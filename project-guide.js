/* Local-only client guide. No network calls, storage or automatic email. */
(() => {
  'use strict';
  const base = 'https://danialjaved.github.io/portfolio/';
  const contact = 'muhammaddanialjaved@gmail.com';
  const goals = {
    product: { title:'Develop a product end to end', service:'End-to-end product development', description:'From idea and requirements to detailed engineering and validation. Prototype fabrication and testing are agreed based on feasibility, access and sourcing.', image:'axiom6-cad.webp', alt:'CAD view of the AXIOM-6 robotic arm concept', label:'Independent concept · in progress', project:'AXIOM-6 robotic arm', page:'axiom6.html', example:'Six-axis CAD layout with virtual motion checks; not a fabricated product.', outputs:['Concept and requirements','Detailed CAD and drawings','Engineering validation plan','Prototype coordination (if feasible)','Functional tests & iteration (if agreed)','Handover package'], suggested:6 },
    cad: { title:'Design a component', service:'Mechanical CAD and prototyping', description:'Start from your sketch or requirements, establish the interfaces, then develop an editable mechanical design for review.', image:'axiom6-cad.webp', alt:'CAD view of the AXIOM-6 robotic arm concept', label:'Independent concept · in progress', project:'AXIOM-6 robotic arm', page:'axiom6.html', example:'Six-axis CAD layout with virtual motion checks; not a fabricated product.', outputs:['Editable CAD model','STEP/STL files','Design review notes','Dimensioned drawings','Assembly and BOM'], suggested:3 },
    strength: { title:'Improve a weak part', service:'Structural simulation and design review', description:'Compare geometry, load paths and material options with clearly stated assumptions, then identify the next physical checks.', image:'platform-deflection.webp', alt:'Simulated displacement result for a lifting mechanism link', label:'Academic team study', project:'Lifting mechanism', page:'linkage.html', example:'Compared dimensions, simulated displacement and material use across nine design iterations.', outputs:['Stress and deflection screening','Load cases and assumptions','Design comparison','Revised CAD','Verification recommendations'], suggested:3 },
    thermal: { title:'Evaluate heat or flow', service:'CFD and thermal screening', description:'Explore airflow, pressure or temperature under agreed operating conditions, with sensitivity checks where the scope allows.', image:'speed.webp', alt:'Simulated speed field around the NACA 2412 airfoil', label:'Independent simulation study', project:'NACA 2412 airfoil screening', page:'airfoil.html', example:'Three mesh levels and force predictions compared; convergence alone did not establish mesh independence.', outputs:['CFD or thermal study','Boundary conditions and assumptions','Plots and engineering report','Sensitivity or mesh assessment','Validation recommendations'], suggested:3 },
    drawings: { title:'Prepare technical drawings', service:'Technical drawings and CAD conversion', description:'Make the design easier to review with clear dimensions, appropriate neutral file formats and an agreed documentation package.', image:'milling.webp', alt:'Simulated rough milling setup for a supplied bearing housing', label:'Academic study', project:'Bearing housing CAD/CAM', page:'housing.html', example:'Dimensioned drawings, four planned machining setups and stock comparison in simulation; physical inspection remains necessary.', outputs:['Dimensioned 2D drawings','STEP or neutral CAD files','Assembly and BOM','CAD conversion or drawing update','Manufacturing review notes'], suggested:2 },
    motion: { title:'Understand system motion', service:'Mechanisms, dynamics and controls', description:'Model how a mechanism moves and responds to inputs, then compare control options and identify what should be tested.', image:'crane-sway.webp', alt:'Measured crane hook trajectory during one-directional sway', label:'Academic team study', project:'Tracking a swinging crane hook', page:'crane.html', example:'Measured hook trajectories analysed in MATLAB; controller comparison was a separate unloaded simulation.', outputs:['Motion or kinematic study','MATLAB scripts or control model','Response plots and comparison','Mechanical layout review','Test plan'], suggested:3 },
    data: { title:'Automate engineering data', service:'Engineering data and reporting', description:'Turn repetitive engineering records into an understandable workflow, with documented inputs, calculations and outputs.', image:null, alt:'', label:'Industrial experience', project:'Maintenance reporting', page:'maintenance.html', example:'Reconciled SAP exports and spreadsheets with Power Query and produced Power BI views for maintenance work order reporting.', outputs:['Data cleaning and validation','Excel/Power Query workflow','Power BI dashboard','Python or MATLAB calculation','Documented reporting process'], suggested:3 }
  };
  const q = (id) => document.getElementById(id);
  const radios = [...document.querySelectorAll('input[name="project-goal"]')];
  const form = q('brief-form');
  const steps = [...form.querySelectorAll('.brief-step')];
  const stepLabels = [...form.querySelectorAll('.brief-steps li')];
  let goal = 'product';
  let step = 0;
  let suggested = new Set();

  function outputs() {
    return [...q('brief-outputs').querySelectorAll('input:checked')].map(input => input.value);
  }
  function renderOutputs() {
    const current = goals[goal];
    suggested = new Set(current.outputs.slice(0,current.suggested));
    const nodes = current.outputs.map((output,index) => {
      const label = document.createElement('label');
      label.className = 'output-option';
      const input = document.createElement('input');
      input.type='checkbox'; input.name='deliverable'; input.value=output; input.checked=suggested.has(output);
      input.id='output-'+index;
      const text = document.createElement('span');text.textContent=output;
      label.append(input,text);
      return label;
    });
    q('brief-outputs').replaceChildren(...nodes);
  }
  function buildSummary() {
    return [
      'Javed Solutions — project enquiry',
      '',
      'Goal: '+goals[goal].title,
      '',
      'Requested deliverables:',
      ...outputs().map(output => '- '+output),
      '',
      'Existing assets: '+(q('brief-assets').value || 'To discuss'),
      'Key constraints: '+(q('brief-constraints').value.trim() || 'To discuss'),
      'Target timing: '+(q('brief-time').value || 'Flexible / to discuss'),
      'Additional notes: '+(q('brief-notes').value.trim() || 'None specified'),
      '',
      'Please confirm feasibility, scope, estimated timeline and a project-specific quote.'
    ].join('\n');
  }
  function syncSummary() {
    const list=outputs();
    q('aside-goal').textContent=goals[goal].title;
    q('aside-outputs').replaceChildren(...(list.length?list:['No deliverables selected yet']).map(output=>{const el=document.createElement('li');el.textContent=output;return el;}));
    q('aside-assets').textContent=q('brief-assets').value || 'To discuss';
    q('aside-time').textContent=q('brief-time').value || 'Flexible';
    const brief=buildSummary();
    q('brief-summary').value=brief;
    q('email-brief').href='mailto:'+contact+'?subject='+encodeURIComponent('Javed Solutions enquiry — '+goals[goal].title)+'&body='+encodeURIComponent(brief.replace(/\n/g,'\r\n'));
  }
  function setStep(index, focus) {
    step=index;
    steps.forEach((element,i)=>{element.hidden=i!==index;});
    stepLabels.forEach((label,i)=>{if(i===index)label.setAttribute('aria-current','step');else label.removeAttribute('aria-current');});
    q('scope-error').hidden=true;
    q('brief-status').textContent='';
    syncSummary();
    if(focus)steps[index].querySelector('h3').focus();
  }
  function selectGoal(key, announce) {
    if(!Object.hasOwn(goals,key))return;
    goal=key;
    const info=goals[goal];
    radios.forEach(radio=>{radio.checked=radio.value===goal;});
    q('goal-heading').textContent=info.service;
    q('goal-description').textContent=info.description;
    q('goal-example').textContent=info.example;
    q('product-case-extra').hidden=key!=='product';
    q('brief-goal').textContent=info.title;
    q('goal-figure').hidden=!info.image;
    q('goal-data-figure').hidden=!!info.image;
    if(info.image) {
      q('goal-image').src='services-assets/'+info.image;
      q('goal-image').alt=info.alt;
      q('goal-case-label').textContent=info.label;
      q('goal-case-link').href=base+info.page;
      q('goal-case-link').textContent=info.project+' ↗';
    }
    q('goal-outputs').replaceChildren(...info.outputs.slice(0,info.suggested).map(output=>{const li=document.createElement('li');li.textContent=output;return li;}));
    renderOutputs();
    setStep(0,false);
    if(announce) q('goal-status').textContent=info.service+' selected. Suggested deliverables updated; previously entered project details retained.';
  }
  radios.forEach(radio=>radio.addEventListener('change',()=>{if(radio.checked)selectGoal(radio.value,true);}));
  q('start-brief').addEventListener('click',()=>{setStep(0,false);requestAnimationFrame(()=>steps[0].querySelector('h3').focus({preventScroll:true}));});
  q('change-goal').addEventListener('click',()=>{const selected=radios.find(r=>r.checked);requestAnimationFrame(()=>selected?.focus());});
  form.addEventListener('submit',e=>e.preventDefault());
  form.addEventListener('input',()=>{
    q('brief-status').textContent='';
    if(outputs().length)q('scope-error').hidden=true;
    syncSummary();
  });
  form.querySelectorAll('.next-step').forEach(button=>button.addEventListener('click',()=>{
    if(step===0 && outputs().length===0){q('scope-error').hidden=false;q('brief-outputs').querySelector('input').focus();return;}
    setStep(Math.min(step+1,2),true);
  }));
  form.querySelectorAll('.prev-step').forEach(button=>button.addEventListener('click',()=>setStep(Math.max(step-1,0),true)));
  q('reset-brief').addEventListener('click',()=>{
    q('brief-assets').selectedIndex=0;
    q('brief-time').selectedIndex=0;
    q('brief-constraints').value='';
    q('brief-notes').value='';
    renderOutputs();setStep(0,true);
    q('brief-status').textContent='Brief reset to suggested deliverables.';
  });
  q('copy-brief').addEventListener('click',async()=>{
    syncSummary();
    try{
      if(!navigator.clipboard?.writeText)throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(q('brief-summary').value);
      q('brief-status').textContent='Brief copied.';
    }catch{
      q('brief-summary').focus();q('brief-summary').select();
      q('brief-status').textContent='Brief selected. Use your device’s Copy command.';
    }
  });
  q('download-brief').addEventListener('click',()=>{
    syncSummary();
    const blob=new Blob([q('brief-summary').value],{type:'text/plain;charset=utf-8'});
    const url=URL.createObjectURL(blob);
    const link=document.createElement('a');link.href=url;link.download='Javed-Solutions-Project-Brief.txt';
    document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
    q('brief-status').textContent='Download prepared.';
  });
  // Only enable interactive UI once handlers and initial state are ready.
  selectGoal('product',false);
  q('select-product').href='#brief';
  q('select-product').addEventListener('click',()=>{selectGoal('product',true);requestAnimationFrame(()=>steps[0].querySelector('h3').focus({preventScroll:true}));});
  q('fallback-hero').hidden=true;
  q('goal-workspace').hidden=false;
  q('hero-project-cta').href='#goal-workspace';
  q('hero-project-cta').addEventListener('click',()=>requestAnimationFrame(()=>radios.find(radio=>radio.checked)?.focus({preventScroll:true})));
  q('brief').hidden=false;
})();
