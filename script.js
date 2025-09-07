document.addEventListener("DOMContentLoaded", () => {
  const playBtn = document.getElementById("playBtn");
  const menuView = document.getElementById("menuView");
  const gameView = document.getElementById("gameView");
  const backBtn = document.getElementById("backBtn");
  const qText = document.getElementById("qText");
  const optsEl = document.getElementById("opts");
  const qCounter = document.getElementById("qCounter");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  // 20 вопросов
  const Q = [
    { t:"The vampire drinks coffee in the abandoned house.",
      c:["🧛","☕","🏚️"], wO:["☕","🧛","🏚️"], w1:["🧜","☕","🏚️"], w2:["🧛","🍵","🏚️"] },
    { t:"The ghost eats candy in the graveyard.",
      c:["👻","🍬","🪦"], wO:["🍬","👻","🪦"], w1:["👻","🍫","🪦"], w2:["👻","🍬","⚰️"] },
    { t:"The witch flies on a broom across the full moon.",
      c:["🧙","🧹","🌕"], wO:["🧙","🌕","🧹"], w1:["🧚","🧹","🌕"], w2:["🧙","🧹","🌙"] },
    { t:"The skeleton dances with a bat at night.",
      c:["💀","🦇","🌙"], wO:["💀","🌙","🦇"], w1:["☠️","🦇","🌙"], w2:["💀","🦉","🌙"] },

    { t:"The zombie eats popcorn while watching a movie at the haunted house.",
      c:["🧟","🍿","🎥","🏚️"], wO:["🧟","🎥","🍿","🏚️"], w1:["🧟","🍿","🎥","🏠"], w2:["🧟","🍭","🎥","🏚️"] },
    { t:"The black cat hides in a pumpkin with a spider.",
      c:["🐈‍⬛","🎃","🕷️","🕸️"], wO:["🐈‍⬛","🕷️","🎃","🕸️"], w1:["🐈‍⬛","🎃","🐍","🕸️"], w2:["🐈‍⬛","🎃","🕷️","🍬"] },
    { t:"The owl guards a cauldron with a magic wand at midnight.",
      c:["🦉","⚗️","🪄","🌙"], wO:["🪄","🦉","⚗️","🌙"], w1:["🦉","⚗️","🔮","🌙"], w2:["🦉","⚗️","🪄","🌕"] },
    { t:"The vampire hosts a tea party with cupcakes at the haunted house.",
      c:["🧛","🍵","🧁","🏚️"], wO:["🧛","🧁","🍵","🏚️"], w1:["🧛","🍵","🧁","🏠"], w2:["🧟","🍵","🧁","🏚️"] },

    { t:"The witch mixes a potion with a test tube in a cauldron under the crescent moon.",
      c:["🧙","🧪","⚗️","🔮","🌙"], wO:["🧙","⚗️","🧪","🔮","🌙"], w1:["🧙","🧪","⚗️","🔮","🌕"], w2:["🧚","🧪","⚗️","🔮","🌙"] },
    { t:"The ghost gives candy to the vampire at the haunted house at night.",
      c:["👻","🍬","🧛","🏚️","🌙"], wO:["👻","🍬","🧛","🌙","🏚️"], w1:["👻","🍭","🧛","🏚️","🌙"], w2:["🧛","🍬","👻","🏚️","🌙"] },
    { t:"The bat steals popcorn from the wolf during movie night.",
      c:["🦇","🍿","🐺","🎥","🌙"], wO:["🐺","🎥","🦇","🍿","🌙"], w1:["🦇","🍿","🐺","🎥","🌕"], w2:["🦇","🍫","🐺","🎥","🌙"] },
    { t:"The mermaid DJs a spooky party with chocolate and lollipops.",
      c:["🧜","🎉","🍫","🍭","🏚️"], wO:["🧜","🍫","🎉","🍭","🏚️"], w1:["🧜","🎉","🍫","🍭","🏠"], w2:["🧝","🎉","🍫","🍭","🏚️"] },

    { t:"The troll cooks soup in a cauldron with a skull and a spider under the full moon.",
      c:["🧌","🍲","⚗️","💀","🕷️","🌕"], wO:["🧌","🍲","💀","⚗️","🕷️","🌕"], w1:["🧌","🍲","⚗️","💀","🕷️","🌙"], w2:["🧌","🍲","⚗️","☠️","🕷️","🌕"] },
    { t:"The elf crafts a magic broom with a wand, a crystal ball, and a bat.",
      c:["🧝","🧹","🪄","🔮","🦇","🌙"], wO:["🧝","🪄","🧹","🔮","🦇","🌙"], w1:["🧝","🧹","🪄","🔮","🦉","🌙"], w2:["🧜","🧹","🪄","🔮","🦇","🌙"] },
    { t:"The genie lights candles for a pumpkin party with cupcakes and candy.",
      c:["🧞","🕯️","🎃","🎉","🧁","🍬"], wO:["🧞","🎉","🕯️","🎃","🧁","🍬"], w1:["🧞","🕯️","🎃","🎉","🧁","🍭"], w2:["🧛","🕯️","🎃","🎉","🧁","🍬"] },
    { t:"The fairy decorates a haunted house with leaves, cobwebs, and a skull.",
      c:["🧚","🏚️","🍂","🕸️","💀","🕯️"], wO:["🧚","🏚️","🕸️","🍂","💀","🕯️"], w1:["🧚","🏚️","🍂","🕸️","☠️","🕯️"], w2:["🧚","🏠","🍂","🕸️","💀","🕯️"] },
    { t:"The zombie and the vampire ride a broom to the haunted house at the full moon.",
      c:["🧟","🧛","🧹","🏚️","🌕","🎃"], wO:["🧛","🧟","🧹","🏚️","🌕","🎃"], w1:["🧟","🧛","🧹","🏠","🌕","🎃"], w2:["🧟","🧛","🧹","🏚️","🌙","🎃"] },
    { t:"The ghost organizes trick-or-treat with candy, lollipops, chocolate, and popcorn.",
      c:["👻","🍬","🍭","🍫","🍿","🎉"], wO:["👻","🍭","🍬","🍫","🍿","🎉"], w1:["👻","🍬","🍭","🍫","🍿","🏚️"], w2:["🧟","🍬","🍭","🍫","🍿","🎉"] },
    { t:"The black cat, the owl, and the wolf guard the grave with candles at night.",
      c:["🐈‍⬛","🦉","🐺","🪦","🕯️","🌙"], wO:["🐈‍⬛","🐺","🦉","🪦","🕯️","🌙"], w1:["🐈‍⬛","🦉","🐺","🪦","🕯️","🌕"], w2:["🐈‍⬛","🦉","🐺","⚰️","🕯️","🌙"] },
    { t:"The witch and the mermaid brew a neon potion with test tubes, a cauldron, and a crystal ball.",
      c:["🧙","🧜","🧪","⚗️","🔮","🌕"], wO:["🧜","🧙","🧪","⚗️","🔮","🌕"], w1:["🧙","🧜","🧪","⚗️","🔮","🌙"], w2:["🧙","🧚","🧪","⚗️","🔮","🌕"] },
  ];

  let idx = 0;

  function render(){
    const total = Q.length;
    const item = Q[idx];
    qText.textContent = item.t;
    qCounter.textContent = `Question ${idx+1} / ${total}`;
    prevBtn.disabled = idx===0;
    nextBtn.disabled = idx===total-1;

    const variants = [
      {k:"A", arr:item.c, correct:true},
      {k:"B", arr:item.wO, correct:false},
      {k:"C", arr:item.w1, correct:false},
      {k:"D", arr:item.w2, correct:false},
    ].sort(()=>Math.random()-0.5);

    optsEl.innerHTML = "";

    for(const v of variants){
      const b = document.createElement("button");
      b.className = "opt";
      const label = document.createElement("span");
      label.className = "label";
      label.textContent = v.k+".";
      b.appendChild(label);

      const row = document.createElement("span");
      row.className = "row";
      row.textContent = v.arr.join(" ");
      b.appendChild(row);

      // ✅ БЕЗ ЛОКА — можно нажимать на все варианты
      b.addEventListener("click", ()=>{
        if(v.correct){ b.classList.add("ok"); }
        else { b.classList.add("bad"); }
      });

      optsEl.appendChild(b);
    }
  }

  playBtn.addEventListener("click", ()=>{
    menuView.classList.remove("active");
    gameView.classList.add("active");
    idx = 0;
    render();
  });
  backBtn.addEventListener("click", ()=>{
    gameView.classList.remove("active");
    menuView.classList.add("active");
  });
  prevBtn.addEventListener("click", ()=>{ if(idx>0){ idx--; render(); }});
  nextBtn.addEventListener("click", ()=>{ if(idx<Q.length-1){ idx++; render(); }});
});