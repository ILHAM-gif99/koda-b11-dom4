const form = document.createElement("form");

function btn() {
  for (let i = 0; i < 2; i++) {
    if (i == 0) {
      const button = document.createElement("button");
      form.prepend(button);
      button.setAttribute("type", "submit");
      button.textContent = "Submit";
    } else {
      const button = document.createElement("button");
      form.prepend(button);
      button.setAttribute("type", "reset");
      button.textContent = "Reset";
    }
  }
}
btn();

function nmRokok() {
  const nm = document.createElement("div");
  form.prepend(nm);
  for (let i = 0; i < 4; i++) {
    if (i == 0) {
      const rk = document.createElement("div");
      nm.prepend(rk);
      const lblInpt = document.createElement("label");
      rk.prepend(lblInpt);
      lblInpt.textContent = "Gudang Garam Filter";
      lblInpt.setAttribute("for", "ggl");
      const inpt = document.createElement("input");
      rk.prepend(inpt);
      inpt.setAttribute("type", "checkbox");
      inpt.setAttribute("id", "ggl");
      inpt.setAttribute("name", "perokok");
      inpt.setAttribute("value", "ggl");
    } else if (i == 1) {
      const rk = document.createElement("div");
      nm.prepend(rk);
      const lblInpt = document.createElement("label");
      rk.prepend(lblInpt);
      lblInpt.textContent = "Lucky Strike";
      lblInpt.setAttribute("for", "ls");
      const inpt = document.createElement("input");
      rk.prepend(inpt);
      inpt.setAttribute("type", "checkbox");
      inpt.setAttribute("id", "ls");
      inpt.setAttribute("name", "perokok");
      inpt.setAttribute("value", "ls");
    } else if (i == 2) {
      const rk = document.createElement("div");
      nm.prepend(rk);
      const lblInpt = document.createElement("label");
      rk.prepend(lblInpt);
      lblInpt.textContent = "Marlboro";
      lblInpt.setAttribute("for", "mb");
      const inpt = document.createElement("input");
      rk.prepend(inpt);
      inpt.setAttribute("type", "checkbox");
      inpt.setAttribute("id", "mb");
      inpt.setAttribute("name", "perokok");
      inpt.setAttribute("value", "mb");
    } else {
      const rk = document.createElement("div");
      nm.prepend(rk);
      const lblInpt = document.createElement("label");
      rk.prepend(lblInpt);
      lblInpt.textContent = "Esse";
      lblInpt.setAttribute("for", "ls");
      const inpt = document.createElement("input");
      rk.prepend(inpt);
      inpt.setAttribute("type", "checkbox");
      inpt.setAttribute("id", "es");
      inpt.setAttribute("name", "perokok");
      inpt.setAttribute("value", "es");
    }
  }
  const ques = document.createElement("div");
  nm.prepend(ques);
  const lblQues = document.createElement("label");
  ques.prepend(lblQues);
  lblQues.textContent = "Jika anda perokok, rokok apa yang anda pernah coba?";
}

nmRokok();

function perokok() {
  const prk = document.createElement("div");
  form.prepend(prk);
  for (let i = 0; i < 2; i++) {
    if (i == 0) {
      const tdk = document.createElement("label");
      prk.prepend(tdk);
      tdk.textContent = "Tidak";
      const wdh = document.createElement("input");
      prk.prepend(wdh);
      wdh.setAttribute("type", "radio");
      wdh.setAttribute("name", "rokok");
    }
    if (i == 1) {
      const ya = document.createElement("label");
      prk.prepend(ya);
      ya.textContent = "Ya";
      const wdh = document.createElement("input");
      prk.prepend(wdh);
      wdh.setAttribute("type", "radio");
      wdh.setAttribute("name", "rokok");
    }
  }
  const bungkus = document.createElement("div");
  prk.prepend(bungkus);
  const label = document.createElement("label");
  bungkus.prepend(label);
  label.textContent = "Apakah anda perokok?";
}
perokok();

function jenisKel() {
  const jk = document.createElement("div");
  form.prepend(jk);
  for (let i = 0; i < 2; i++) {
    if (i == 0) {
      const pr = document.createElement("label");
      jk.prepend(pr);
      pr.textContent = "Perempuan";
      const wdh = document.createElement("input");
      jk.prepend(wdh);
      wdh.setAttribute("type", "radio");
      wdh.setAttribute("name", "jenis_kelamin");
    }
    if (i == 1) {
      const lk = document.createElement("label");
      jk.prepend(lk);
      lk.textContent = "Laki-laki";
      const wdh = document.createElement("input");
      jk.prepend(wdh);
      wdh.setAttribute("type", "radio");
      wdh.setAttribute("name", "jenis_kelamin");
    }
  }
  const bungkus = document.createElement("div");
  jk.prepend(bungkus);
  const label = document.createElement("label");
  bungkus.prepend(label);
  label.textContent = "Apa jenis kelamin anda";
}
jenisKel();

function input() {
  for (let i = 0; i < 2; i++) {
    const nm = document.createElement("div");
    form.prepend(nm);
    for (let j = 0; j < 1; j++) {
      const input = document.createElement("input");
      nm.prepend(input);
      const bungkus = document.createElement("div");
      nm.prepend(bungkus);
      if ((j = i)) {
        const label = document.createElement("label");
        bungkus.prepend(label);
        label.setAttribute("for", "name");
        label.textContent = "Siapa nama anda?";
        input.setAttribute("type", "text");
      } else {
        const label = document.createElement("label");
        bungkus.prepend(label);
        label.setAttribute("for", "age");
        label.textContent = "Berapa umur anda?";
        input.setAttribute("type", "number");
      }
    }
  }
}

input();

document.body.prepend(form);
