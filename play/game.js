'use strict';
(() => {
  const get=id=>document.getElementById(id);
  const canvas=get('unity-canvas'), stage=get('screen');
  const guide=get('guide'), full=get('expand');
  const loader=get('loader'), problem=get('problem'), progress=loader.querySelector('progress');
  const status=get('status');
  const revision=new URL(document.currentScript.src).search;
  let instance, failed=false, last=0;
  const focus=()=>{if(!guide.open&&!failed)canvas.focus({preventScroll:true})};
  const pause=()=>instance?.SendMessage('NEUROBREAK  |  The Rust Slums','PauseForWebsite');
  const fail=msg=>{
    if(failed)return;
    failed=true;
    loader.hidden=true;
    problem.hidden=false;
    problem.querySelector('p').textContent=msg;
    get('retry').focus();
  };
  const loadProgress=value=>{
    last=Math.max(last,Math.min(99,Math.floor(value*100)));
    if(last>=90)status.textContent='Starting game';
    progress.value=last;
    get('percent').textContent=last+'%';
  };
  function start() {
    if(!window.WebAssembly || !document.createElement('canvas').getContext('webgl2')) {
      fail('This game needs WebGL 2 and WebAssembly. Try a current desktop browser with hardware acceleration enabled.');
      return;
    }
    const build='./Build/';
    const script=document.createElement('script');
    script.src=build+'Web.loader.js'+revision;
    script.onerror=()=>fail('The game files could not be reached. Check your connection and try again.');
    script.onload=async()=>{
      try{
        instance=await createUnityInstance(canvas,{
          dataUrl:build+'Web.data.unityweb'+revision,
          frameworkUrl:build+'Web.framework.js.unityweb'+revision,
          codeUrl:build+'Web.wasm.unityweb'+revision,
          streamingAssetsUrl:'StreamingAssets',
          companyName:'Rust Slums',productName:'NEUROBREAK',productVersion:'0.3.0',
          devicePixelRatio:1,
          autoSyncPersistentDataPath:true,
          showBanner:(msg,kind)=>{
            if(kind==='error'){
              console.error(msg);
              fail('The web player encountered a loading error. Reload the game or try another browser with WebGL 2.');
            }else console.warn(msg);
          }
        },loadProgress);
        if(failed)return;
        progress.value=100;
        get('percent').textContent='100%';
        status.textContent='Ready';
        requestAnimationFrame(()=>requestAnimationFrame(()=>{
          loader.classList.add('done');
          loader.setAttribute('aria-hidden','true');
          focus();
        }));
      }catch(err){
        console.error(err);
        fail('The game couldn’t start. Check your connection and try a browser with WebGL 2 and hardware acceleration.');
      }
    };
    document.head.appendChild(script);
  }
  get('retry').addEventListener('click',()=>location.reload());
  get('help').addEventListener('click',()=>{
    pause();
    guide.showModal();
  });
  guide.addEventListener('close',focus);
  full.hidden=!stage.requestFullscreen || !document.fullscreenEnabled;
  full.addEventListener('click',async()=>{
    try{
      await stage.requestFullscreen();
    }catch{
      get('input-hint').textContent='Fullscreen is unavailable in this browser.';
    }
    focus();
  });
  document.addEventListener('fullscreenchange',focus);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  document.addEventListener('pointerlockchange',()=>{
    if(!document.pointerLockElement && instance && !guide.open){
      // Escape may be consumed by the browser when it releases the cursor.
      setTimeout(()=>{if(!document.pointerLockElement)pause()},60);
    }
  });
  canvas.addEventListener('contextmenu',e=>e.preventDefault());
  canvas.addEventListener('pointerdown',focus);
  canvas.addEventListener('webglcontextlost',()=>fail('The graphics connection was lost. Reload to resume from your last checkpoint.'));
  canvas.addEventListener('keydown',event=>{
    if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(event.code))event.preventDefault();
  });
  window.addEventListener('gamepadconnected',()=>get('input-hint').textContent='A to select · Start to pause');
  window.addEventListener('gamepaddisconnected',()=>get('input-hint').textContent='Enter to select · P to pause');
  start();
})();
