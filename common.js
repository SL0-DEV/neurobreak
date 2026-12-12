'use strict';
(() => {
  const label = document.querySelector('[data-switch]');
  const keys = document.querySelector('[data-bindings]');
  const controls = [
    ['Move', 'W A S D', 'Left stick'],
    ['Look', 'Mouse', 'Right stick'],
    ['Jump / wall kick', 'Space', 'A'],
    ['Dash', 'Shift', 'RT'],
    ['Grapple', 'E', 'LB'],
    ['Slash', 'Left click', 'X'],
    ['Power punch', 'Right click', 'Y'],
    ['Parry', 'Q', 'LT'],
    ['Rescue / use', 'F', 'B'],
    ['Lock on', 'Middle click', 'RB'],
    ['Overdrive', 'R', 'LS + RS'],
    ['Pause', 'P / Esc', 'Start'],
    ['Confirm', 'Enter', 'A'],
    ['Back', 'Esc', 'B']
  ];
  const sprite = document.querySelector('.brand use').getAttribute('href').split('#')[0];
  label.className = 'devices';
  label.role = 'group';
  label.setAttribute('aria-label','Input device');
  label.innerHTML = ['Keyboard','Gamepad'].map((name, i) =>
    '<button type="button" aria-pressed="false"><svg aria-hidden="true" class="icon"><use href="'+
    sprite+'#'+(i ? 'pad' : 'keyboard')+'"/></svg>'+name+'</button>').join('');
  const buttons = [...label.children];
  function selectDevice(index) {
    buttons.forEach((el,i) => el.setAttribute('aria-pressed', String(i === index)));
    keys.innerHTML = '<dl>'+controls.map(row=>{
      const names = row[index+1] === 'W A S D' ? ['W','A','S','D'] : [row[index+1]];
      return '<div class="pair"><dt>'+row[0]+'</dt><dd>'+names.map(name=>'<kbd>'+name+'</kbd>').join('')+'</dd></div>';
    }).join('')+'</dl><p class="hint">'+(index ?
      'Press a button to connect your controller. Press both sticks together for Overdrive.' :
      'Hold jump for extra height. Tap E near a gold ring and tap again to chain grapples.')+'</p>';
  }
  buttons.forEach((el,i)=>el.addEventListener('click',()=>selectDevice(i)));
  selectDevice(0);
  for (const dlg of document.querySelectorAll('dialog')) {
    dlg.querySelector('[data-close]').addEventListener('click',()=>dlg.close());
    dlg.addEventListener('click', event=>{
      if(event.target !== dlg) return;
      const b=dlg.getBoundingClientRect();
      if(event.clientX<b.left || event.clientX>b.right || event.clientY<b.top || event.clientY>b.bottom) dlg.close();
    });
  }
})();