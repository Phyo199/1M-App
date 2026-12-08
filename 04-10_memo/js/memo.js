"use strict";


window.addEventListener("DOMContentLoaded", 
  function() {
    
    if (typeof localStorage === "undefined") {
      window.alert("このブラウザはLocal Storage機能が実装されていません");
      return;
    } else {
      viewStorage();
      saveLocalStorage(); 
      delLocalStorage();
      allClearLocalStorage();
      selectTable();

    }
  }, false
);


function saveLocalStorage() {
  const save = document.getElementById("save");
  save.addEventListener("click", function(e) {
      e.preventDefault();   
      const key = document.getElementById("textKey").value;
      const value = document.getElementById("textMemo").value;

      
      
if (key=="" || value=="") {
  playButtonSound("error");
  Swal.fire({
        title: '<span style="color:white; font-size:18px; font-weight:bold;">1M App </spam>'
      , html : '<span style="color:white; font-size:13px; font-weight:bold;">Key、Memoはいずれも必須です。</spam>'
      , type : "error" 
      , background: "url('../img/B3.jpg')"
      , allowOutsideClick : false 
  });
  return;
}else{
  let w_msg = '<span style="color:white; font-size:15px; font-weight:bold;">LocalStorageに\n 「'+ key + " " + value + '」\nを保存 (save) しますか？</spam>';
  playButtonSound("question");
  Swal.fire({
        title: '<span style="color:white; font-size:18px; font-weight:bold;">1M App </spam>'
      , html : w_msg 
      , type : "question" 
      , background: "url('../img/B4.jpg')"
      , showCancelButton : true 
  }).then(function(result) {
      
      if (result.value === true) {
          localStorage.setItem(key, value);
          viewStorage(); 
          let w_msg = '<span style="color:#0f0101; font-size:15px; font-weight:bold;">"LocalStorageに ' + key + " " + value + ' を保存 (ほぞん) しました。</spam>';
          playButtonSound("success");
          Swal.fire({
                title: "1M App" 
              , html : w_msg 
              , type : "success" 
              , background: "url('../img/B5.jpg')"
              , allowOutsideClick : false 
          });
          document.getElementById("textKey").value = "";
          document.getElementById("textMemo").value = "";
      }
  });
}

    }, false
  );
};





function delLocalStorage() {
  const del = document.getElementById("del");
  del.addEventListener("click",
    function(e) {
      e.preventDefault();
      const chkbox1 = document.getElementsByName("chkbox1");
      const table1 = document.getElementById("table1");
      let w_cnt = 0;

      w_cnt = selectCheckBox("del");

      if (w_cnt >= 1) {
        let w_msg ='<span style="color:white; font-size:10px; font-weight:bold;"> LocalStorageから [' + w_cnt + '] 件を削除 (delete) しますか？</spam>';
        playButtonSound("question");
        Swal.fire({
              title: '<span style="color:white; font-size:18px; font-weight:bold;">1M App </spam>'
            , html : w_msg 
            , type : "question" 
            , background: "url('../img/B4.jpg')"
            , showCancelButton : true 
        }).then(function(result) {
            
            if (result.value === true) {
                for (let i = chkbox1.length - 1; i >= 0; i--) {
                    if (chkbox1[i].checked) {
                        localStorage.removeItem(table1.rows[i+1].cells[1].firstChild.data);
                    }
                }
                viewStorage(); 
                let w_msg = "LocalStorageから " + w_cnt + " 件を削除 (delete) しました。";
                playButtonSound("success");

                Swal.fire({
                      title: "1M App" 
                    , html : w_msg 
                    , type : "success" 
                    , background: "url('../img/B5.jpg')"
                    , allowOutsideClick : false 
                });
                document.getElementById("textKey").value = "";
                document.getElementById("textMemo").value = "";
            }
        });
      }
    }, false
  );
  
}
const table1 = document.getElementById("table1");

table1.addEventListener("click", function(e) {

// ごみ箱アイコンをクリックしたか確認
if (!e.target.classList.contains("trash_icon")) {
return;
}

const row = e.target.closest("tr");
const key = row.cells[1].textContent.trim();

const memoText = row.cells[2].textContent.trim();



// 1. Question
playButtonSound("question");

Swal.fire({
title: '<span style="color:white; font-size:18px; font-weight:bold;">1M App</span>',
html: `<span style="color:white; font-size:16px; font-weight:bold;">LocalStorageから「${key} ${memoText}」を削除(delete)しますか？</span>`,
type: "question",
background: "url('../img/B4.jpg')",
showCancelButton: true,
confirmButtonText: "OK",
cancelButtonText: "キャンセル",
allowOutsideClick: false
}).then(function(result) {

if (result.value === true) {

// 選択した行を削除
localStorage.removeItem(key);
viewStorage();

// 2. Success
playButtonSound("success");

Swal.fire({
title: '<span style="color:#160303; font-size:18px; font-weight:bold;">1M App</span>',
html: `<span style="color:#0a0000; font-size:16px; font-weight:bold;">LocalStorageから「${key} ${memoText}」を削除(delete)しました。</span>`,
type: "success",
background: "url('../img/B5.jpg')",
allowOutsideClick: false
});
}
});

}, false);






function allClearLocalStorage() {
  const allClear = document.getElementById("allClear");
  allClear.addEventListener("click",
    function(e) {
      e.preventDefault();
      let w_msg = '<span style="color:white; font-size:10px; font-weight:bold;">LocalStorageのデータをすべて削除 (all clear) します。<br>よろしいですか？</spam>';
      playButtonSound("question");
      Swal.fire({
            title: '<span style="color:white; font-size:18px; font-weight:bold;">1M App </spam>'
          , html : w_msg 
          , type : "question" 
          , background: "url('../img/B4.jpg')"
          , showCancelButton : true 
      }).then(function(result) {
          
          if (result.value === true) {
              localStorage.clear();
              viewStorage(); 
              let w_msg = "LocalStorageのデータをすべて削除 (all clear) しました。";
              playButtonSound("success");

              Swal.fire({
                    title: "1M App"
                  , html : w_msg 
                  , type : "success" 
                  , background: "url('../img/B5.jpg')"
                  , allowOutsideClick : false 
              });
              document.getElementById("textKey").value = "";
              document.getElementById("textMemo").value = "";
          }
      });
    }, false
  );
};






function selectTable() {
  const select = document.getElementById("select");
  select.addEventListener("click",
    function(e) {
      e.preventDefault();
      selectCheckBox("select");
    }, false
  );
}

function selectCheckBox(mode) {
  let w_cnt = 0;
  const chkbox1 = document.getElementsByName("chkbox1");
  const table1 = document.getElementById("table1");
  let w_textKey = "";
  let w_textMemo = "";

  for(let i = 0; i < chkbox1.length; i++){
    if(chkbox1[i].checked){
      if(w_cnt === 0){
        w_textKey = table1.rows[i+1].cells[1].firstChild.data;
        w_textMemo = table1.rows[i+1].cells[2].firstChild.data;
      }
      w_cnt++;
    }
  }
  document.getElementById("textKey").value = w_textKey;
  document.getElementById("textMemo").value = w_textMemo;

  if (mode === "select") {
    if(w_cnt === 1) {
      return w_cnt;
    }
    else {
      playButtonSound("error");
      Swal.fire({
            title: '<span style="color:white; font-size:18px; font-weight:bold;">1M App </spam>'  
          , html : '<span style="color:white; font-size:13px; font-weight:bold;">1つ選択（select）してください。</span>' 
          , type : "error" 
          , background: "url('../img/B3.jpg')"
          , allowOutsideClick : false 
      });
    }
  }
  if (mode === "del") {
    if (w_cnt >= 1) {
      return w_cnt;
    }
    else {
      playButtonSound("error");
      Swal.fire({
            title: '<span style="color:white; font-size:18px; font-weight:bold;">1M App </spam>' 
          , html : '<span style="color:white; font-size:13px; font-weight:bold;">1つ以上選択（select）してください。</span>' 
          , type : "error" 
          , background: "url('../img/B3.jpg')"
          , allowOutsideClick : false 
      });
    }
  }
}





function viewStorage() {

  const list = document.getElementById("list");
  
  while(list.rows[0]) list.deleteRow(0);

  
  for (let i = 0; i < localStorage.length; i++) {
      let w_key = localStorage.key(i);

      
      let tr = document.createElement("tr");
      let td1 = document.createElement("td");
      let td2 = document.createElement("td");
      let td3 = document.createElement("td");
      let td4 = document.createElement("td");

      list.appendChild(tr);
      tr.appendChild(td1);
      tr.appendChild(td2);
      tr.appendChild(td3);
      tr.appendChild(td4);

      td1.innerHTML = "<input type='checkbox' name='chkbox1'>";
      td2.innerHTML = w_key;
      td3.innerHTML = localStorage.getItem(w_key);
      td4.innerHTML = "<img class='trash_icon' src='img/trash_icon.png'>";
  }
  $("#table1").tablesorter({  
    sortList: [[1, 0]]           
  });                            

  $("#table1").trigger("update");
}
function playButtonSound(type) {

  const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

  const audio = new AudioContextClass();

  function play() {

      function beep(frequency, start, duration) {

          const oscillator = audio.createOscillator();
          const gain = audio.createGain();

          oscillator.connect(gain);
          gain.connect(audio.destination);

          oscillator.frequency.value = frequency;
          oscillator.type = "sine";

          const time = audio.currentTime + start;

          gain.gain.setValueAtTime(0.2, time);
          gain.gain.exponentialRampToValueAtTime(
              0.001, time + duration
          );

          oscillator.start(time);
          oscillator.stop(time + duration);
      }

      if (type === "question") {
          beep(600, 0, 0.15);
          beep(800, 0.18, 0.15);
      }

      if (type === "success") {
          beep(600, 0, 0.12);
          beep(800, 0.15, 0.12);
          beep(1000, 0.30, 0.20);
      }

      if (type === "error") {
          beep(300, 0, 0.20);
          beep(200, 0.25, 0.25);
      }
  }

  if (audio.state === "suspended") {
      audio.resume().then(play);
  } else {
      play();
  }
}