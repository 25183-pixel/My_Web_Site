let div1 = document.getElementById("afficheTask_Today");//4eli y8hr v div ce Jour des inputes 
let div2 = document.getElementById("afficheTask_Tomorrow");//4eli y8hr v div Demain des inputes
let div3 = document.getElementById("afficheTask_7D");//4eli y8hr v Div apres 7js des inputes 
let div4 = document.getElementById("someTime")//4eli y8hr v Div Parfois des inputes 
let complet = document.getElementById("complete");
let cancel = document.getElementById("canceled");
let tab_tache_Today = []; //ndur kani lyn tlyt ndiv chi sabgu chu annuler ygb8 blastu matbgue vm input vide w ymchi humwe ycreyi w7de;kani ntm naccedi 3le 4uk les input eli 8ahrin el user 
let tab_tache_Tomorrow = [];  
let tab_tache_7D = []; 
let tab_Parfois = []; 
let tab_Save_Complete = []; //4eli y8hr v div Cpmlete des inputes 
let tab_Canseled =[]; //4eli y8hr v div Annule des inputes 
let compt;
// let TD_length = 1  ;// ha4e huwe taille l79i9i el les tableau eli 8ahr l'utilisateur lyn nm7i element mn le tableau taillu yntgs v localstroge so lahi e3ud mahu kivt 4elimkivn user 5lah so 7tjt ha4i 
let without_reload ; // Kanu il relaode la page  maymchi 4li v l'ecran lahi nrestauri vih le tableau au format JSON w 3agb 4ak nrdhe lltableau originale e3ud type 3ad tableau 
let tab_tache_Today_value =[]; // ha4e huwe eli lahi nstoku v locale Storage car les elements HTML perdus dans localStorage return {}
let tab_tache_Tomorrow_value =[];//ha4u eli vihm value kamlin nvs role 4li vughm 
let tab_tache_7D_value = [];
let tab_tache_Parfois_value = [];
let tab_tache_Completed_value =[];
let tab_tache_Canceled_value =[];
let tab_canceled_Today =[]; // 4eli selctionnyt eni lahi ncncilih mn Ce jour vih ela valeures l'input seulemet 
let tab_canceled_Tmorrow =[]; // 4eli selectionnyt eni lahi ncncilh mn Tommorw vih ela valeures l'input seulemet
let tab_canceled_SomeTime=[]; // 4eli selectionnyt eni lahi ncncilih mn Parfois vih ela valeures l'input seulemet
let tab_canceled_AP7D =[]; //4eli selectionnyt eni lahi ncncilih mn Apres 7js vih ela valeures l'input seulemet
// ------------➕➕➕ Ajout task aujourdhui ➕➕➕---------------
// localStorage.setItem("TD_length",TD_length);
function addTask_Today(){
    let note = prompt(" chèr utilsateur veuillez entrer votre tâches aujourdhui");
    if(note !== "" && note !== null){
    localStorage.setItem(note,note);
    let div_contenent = document.getElementById("today_tache");

    if(div_contenent.value){
        for(let i = 0 ; i<tab_tache_Today.length;i++){
        if(tab_tache_Today[i].value === note){
            alert("il est déja là");
            return;
    }
}
// Yak kan matbgali blasse vide v div eli v interface;
// let fixe_tab_tache_Today;//yak kani ntm mcontrolye l3le i3ud taillehm mahu mtgad 
       for(let i = 0 ; i<tab_tache_Today.length;i++){
        if(tab_tache_Today[i].value === ""){
            tab_tache_Today[i].value = localStorage.getItem(note);
             // Yak kani itm User la3dl reload trtdlu page 3nd bl mny wgv 4ak lw9t 
            without_reload = localStorage.getItem("tab_tache_Today");
            let vrai_table  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table.length;j++){
                if(vrai_table[j] === ""){
                    vrai_table[j] = tab_tache_Today[i].value;
                    localStorage.setItem("tab_tache_Today",JSON.stringify(vrai_table));
                    return;
                }
            }
                  vrai_table.push(tab_tache_Today[i].value);
                  localStorage.setItem("tab_tache_Today",JSON.stringify(vrai_table));
                  return;
                
            }
        }
    
      const newInput =  document.createElement("input");
        newInput.value = localStorage.getItem(note);
       newInput.name = note;
       div1.appendChild(newInput);
       tab_tache_Today.push(newInput);
    //    TD_length = TD_length + 1;
    //    localStorage.setItem("TD_length",TD_length);

    //    --------------- NB  -----------
        without_reload = localStorage.getItem("tab_tache_Today");
       let vrai_table  = JSON.parse(without_reload);
        vrai_table.push(newInput.value);
        localStorage.setItem("tab_tache_Today",JSON.stringify(vrai_table));
    //  ---------------- NB ----------------

}else{
    // *********
    // console.log(localStorage.getItem("TD_length"));
     for(let i = 0 ; i<tab_tache_Today.length;i++){
        if(tab_tache_Today[i].value === ""){
            tab_tache_Today[i].value = localStorage.getItem(note);
//mkivni drtu -------
          without_reload = localStorage.getItem("tab_tache_Today");
            let vrai_table  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table.length;j++){
                if(vrai_table[j] === ""){
                    vrai_table[j] = tab_tache_Today[i].value;
                    localStorage.setItem("tab_tache_Today",JSON.stringify(vrai_table));
                    return;
                }
            }
                  vrai_table.push(tab_tache_Today[i].value);
                  localStorage.setItem("tab_tache_Today",JSON.stringify(vrai_table));
                  return;
                
            }
           

           }

            // Yak kani itm User la3dl reload trtdlu page 3nd bl mny wgv 4ak lw9t 
           /* without_reload = localStorage.getItem("tab_tache_Today");
            let vrai_table  = JSON.parse(without_reload);
            vrai_table.push(tab_tache_Today[i].value);
            localStorage.setItem("tab_tache_Today",JSON.stringify(vrai_table));
            return;
           */
            
       
    // div_contenent.style.backgroundColor = "";
      div_contenent.value = localStorage.getItem(note) ;
      tab_tache_Today.push(div_contenent);
      tab_tache_Today_value.push(div_contenent.value);
      localStorage.setItem("tab_tache_Today",JSON.stringify(tab_tache_Today_value));
   }
 } else{
    return;
}
}
// ---------- controle reload Page 📟📟📟📟--------
function controle_Reloading(){
if(localStorage.length === 0){
    return;
}else{
     let originale_input_today = document.getElementById("today_tache");
     let originale_input_tomorrow = document.getElementById("tomorrow_tache");
     let originale_input_AP7D = document.getElementById("Ap7j_tache");
     let originale_input_Parfois = document.getElementById("somtime_tache");
     let originale_input_Complet = document.getElementById("complete_tache");
     let originale_input_Canceled  = document.getElementById("canceled_tache");
     let TD_length = localStorage.getItem("TD_length");
    if(localStorage.getItem("tab_tache_Today")){
       const  temp = localStorage.getItem("tab_tache_Today");
       const    our_newTab = JSON.parse(temp);
        for(let i = 0;i <our_newTab.length ;i++){
            if( i=== 0  ){ 
                  if (our_newTab[i] === ""){
                    originale_input_today.placeholder = "---vide---";
                    originale_input_today.value = "";
                    tab_tache_Today[i] = originale_input_today;
                  }else{
                  originale_input_today.value = our_newTab[i];
                  tab_tache_Today[i] = originale_input_today;
                  }
              
            }else{
                if(our_newTab[i] === ""){
                const tempInput = document.createElement("input");
                tempInput.value = "";
                tempInput.placeholder = "---vide---";
                div1.appendChild(tempInput);
                tab_tache_Today[i] = tempInput;
                }else{
                const tempInput = document.createElement("input");
                tempInput.value = our_newTab[i];
                div1.appendChild(tempInput);
                tab_tache_Today[i] = tempInput;
                    }
                     
                }
                    
                  
                   
    }
    } 

  if(localStorage.getItem("tab_tache_Tomorrow")){
       const tempTM = localStorage.getItem("tab_tache_Tomorrow");
       const our_newTab_TM = JSON.parse(tempTM);
       for(let j=0;j < our_newTab_TM.length;j++){
        if(j===0 ){
            if(our_newTab_TM[j] === ""){
                 originale_input_tomorrow.placeholder = "---vide--";
                 originale_input_tomorrow.value = "";
                 tab_tache_Tomorrow[j] = originale_input_tomorrow;
            }else{
                originale_input_tomorrow.value = our_newTab_TM[j];
                tab_tache_Tomorrow[j] = originale_input_tomorrow;
            }
        }else{
            if(our_newTab_TM[j] === ""){
               const tempInput = document.createElement("input");
               tempInput.value = "";
                tempInput.placeholder = "---vide---";
                div2.appendChild(tempInput);
                tab_tache_Tomorrow[j] = tempInput;
            }else{
                const tempInput = document.createElement("input");
                tempInput.value = our_newTab_TM[j];
                div2.appendChild(tempInput);
                tab_tache_Tomorrow[j] = tempInput;

            }
            
        }
       }
}   if(localStorage.getItem("tab_tache_7D")){
    const temp7D = localStorage.getItem("tab_tache_7D");
    const our_newTab_7D = JSON.parse(temp7D);
    for(let k=0;k<our_newTab_7D.length;k++){
        if(k===0){
            if(our_newTab_7D[k] === ""){
                originale_input_AP7D.placeholder = "---vide---";
                originale_input_AP7D.value = "";
                tab_tache_7D[k] = originale_input_AP7D;
                  }else{
                  originale_input_AP7D.value = our_newTab_7D[k];
                  tab_tache_7D[k] = originale_input_AP7D;
                  }
            
            
        }else{
            if(our_newTab_7D[k] === ""){     
            const tempInput = document.createElement("input");
            tempInput.value = "";
            tempInput.placeholder = "---vide---";
            div3.appendChild(tempInput);
            tab_tache_7D[k] = tempInput;
        }else{
            const tempInput = document.createElement("input");
                tempInput.value = our_newTab_7D[k];
                div3.appendChild(tempInput);
                tab_tache_7D[k] = tempInput;
        }
    }

}  
} if(localStorage.getItem("tab_Parfois")){
    const tempParfois = localStorage.getItem("tab_Parfois");
    const our_newTab_Parfois = JSON.parse(tempParfois);
    for(let z=0; z  < our_newTab_Parfois.length;z++){
        if(z===0 ){
            if (our_newTab_Parfois[z] === ""){
                    originale_input_Parfois.placeholder = "---vide---";
                    originale_input_Parfois.value = "";
                    tab_Parfois[z] = originale_input_Parfois;
            }else{
            originale_input_Parfois.value = our_newTab_Parfois[z];
            tab_Parfois[z] = originale_input_Parfois;
            }

        }else{
            if(our_newTab_Parfois[z] === ""){
                const tempInput = document.createElement("input");
                tempInput.value = "";
                tempInput.placeholder = "---vide---";
                div4.appendChild(tempInput);
               tab_Parfois[z] = tempInput;
        
    }else{
        const tempInput = document.createElement("input");
            tempInput.value = our_newTab_Parfois[z];
             div4.appendChild(tempInput);
             tab_Parfois[z] = tempInput;
    }
        }
    }
} 
  if(localStorage.getItem("tab_Save_Complete")){
    const tempComplet = localStorage.getItem("tab_Save_Complete");
    const our_newTab_Comp = JSON.parse(tempComplet);
    for(let w=0; w < our_newTab_Comp.length;w++){
        if(w===0 ){
            if (our_newTab_Comp[w] === ""){
                    originale_input_Complet.placeholder = "---vide---";
                    originale_input_Complet.value = "";
                    tab_Save_Complete[w] = originale_input_Complet;
                  }else{
                  originale_input_Complet.value = our_newTab_Comp[w];
                  tab_Save_Complete[w] = originale_input_Complet;
                  }

            // originale_input_Complet.value = our_newTab_Comp[w];
        }else{
             if(our_newTab_Comp[w] === ""){
                const tempInput = document.createElement("input");
                tempInput.value = "";
                tempInput.placeholder = "---vide---";
                complet.appendChild(tempInput);
                tab_Save_Complete[w] = tempInput;
                }else{
                const tempInput = document.createElement("input");
                tempInput.value = our_newTab_Comp[w];
                complet.appendChild(tempInput);
                tab_Save_Complete[w] = tempInput;
                    }
        }
    }

}  
if(localStorage.getItem("tab_Canseled")){
    const  temp = localStorage.getItem("tab_Canseled");
       const  our_newTab_Canceled = JSON.parse(temp);
       for(let y = 0;y <our_newTab_Canceled.length ;y++){
            if( y=== 0  ){ 
                  if (our_newTab_Canceled[y] === ""){
                    originale_input_Canceled.placeholder = "---vide---";
                    originale_input_Canceled.value = "";
                    tab_Canseled[y] = originale_input_Canceled;
                  }else{
                  originale_input_Canceled.value = our_newTab_Canceled[y];
                  tab_Canseled[y] = originale_input_Canceled;
                  }
                }else{
                 if(our_newTab_Canceled[y] === ""){
                const tempInput = document.createElement("input");
                tempInput.value = "";
                tempInput.placeholder = "---vide---";
                cancel.appendChild(tempInput);
                tab_Canseled[y] = tempInput;
                }else{
                const tempInput = document.createElement("input");
                tempInput.value = our_newTab_Canceled[y];
                cancel.appendChild(tempInput);
                tab_Canseled[y] = tempInput;
                    }
                  }

}

}
}
}
// --------  Verification si User a fait une reload d'une page -------------
const boite = performance.getEntriesByType("navigation");
const API = boite[0];
if(API.type === "reload"){
controle_Reloading();
}
else {
    
    // if(API.type === "navigate"){
        // if(localStorage.length !== 0){
            // controle_Reloading();
        // }
    // }
    localStorage.clear();
    
}



// ---------------✅✅✅✅✅✅ task aujourdhui complete ✅✅✅✅✅✅----------
function Task_completed_Today(){
    let listen =0;
    let est_ceque_rytblasse_saybe_v_div_user_complet =0;
 compt =0;
// let complet = document.getElementById("complete");
let selection = prompt("les quelles est completé ?");

let div_contenent = document.getElementById("complete_tache");
if(selection !== "" && selection !== null){
 for(let i = 0 ; i<tab_tache_Today.length;i++){
        if(tab_tache_Today[i].value === selection){
            compt++;
            break;
        }
    }
   if(compt!== 0){ 
            if(div_contenent.value){
              const newInput =  document.createElement("input");
              newInput.value= localStorage.getItem(selection);
             if(newInput.value ){
// ----------------------  kan itm chi completer yngl3 mn Today w mn LocalStorage ---------
for(let i = 0 ; i<tab_tache_Today.length;i++){
            if(tab_tache_Today[i].value === selection){
            // without_reload = localStorage.getItem("tab_tache_Today");
            // let vrai_table1  = JSON.parse(without_reload);
            // vrai_table1.pop(tab_tache_Today[i].value);
            // localStorage.setItem("tab_tache_Today",JSON.stringify(vrai_table1));
            tab_tache_Today[i].value = "";
            tab_tache_Today[i].placeholder = "----vide---";
            // 4ili ngl3t ndir vblhe "" kani ncontrolih ndir ve placeholder vide 3agb reload
            // without_reload = localStorage.getItem("tab_tache_Today");
            // let vrai_table  = JSON.parse(without_reload);
            // vrai_table.push(tab_tache_Today[i].value);
            // localStorage.setItem("tab_tache_Today",JSON.stringify(vrai_table));
            // return;
            break;
        }
    }

       without_reload = localStorage.getItem("tab_tache_Today");
            let vrai_table1  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                    vrai_table1.splice(j,1,"");
                    break;
                    // TD_length = vrai_table1.length + 1;
                    // TD_length = TD_length -1;
            }
        }
        // console.log(TD_length);
            localStorage.setItem("tab_tache_Today",JSON.stringify(vrai_table1));
// ----------------------------
for(let t=0;t<tab_Save_Complete.length;t++){
                    if(tab_Save_Complete[t].value === ""){
                        tab_Save_Complete[t].value = newInput.value;
                        let temp = localStorage.getItem("tab_Save_Complete");
                        let vari_tab = JSON.parse(temp);
                        for(let j=0;j<vari_tab.length;j++){
                if(vari_tab[j] === ""){
                    vari_tab[j] = tab_Save_Complete[t].value;
                    localStorage.setItem("tab_Save_Complete",JSON.stringify(vari_tab));
                     listen++;
                    break;
                }
            } 
            est_ceque_rytblasse_saybe_v_div_user_complet++;
                break;
                    }
                }
                // complet.appendChild(newInput);
                if(listen !== 1){
                    if(est_ceque_rytblasse_saybe_v_div_user_complet ===0){
                     tab_Save_Complete.push(newInput);
                      tab_tache_Completed_value.push(newInput.value);
                       let temp = localStorage.getItem("tab_Save_Complete");
                    let vari_tab = JSON.parse(temp);
                    vari_tab.push(newInput.value);
                   localStorage.setItem("tab_Save_Complete",JSON.stringify(vari_tab));
                   complet.appendChild(newInput);
                    }
                    // else{
                    //   complet.appendChild(newInput);
                        // tab_tache_Completed_value.push(newInput.value);
                    //    let temp = localStorage.getItem("tab_Save_Complete");
                    // let vari_tab = JSON.parse(temp);
                    // vari_tab.push(newInput.value);
                //    localStorage.setItem("tab_Save_Complete",JSON.stringify(vari_tab));
                    // }
                }

            }    
/*
             complet.appendChild(newInput);
             tab_Save_Complete.push(newInput);
             tab_tache_Completed_value.push(newInput.value);
             let temp = localStorage.getItem("tab_Save_Complete");
             let vari_tab = JSON.parse(temp);
             vari_tab.push(newInput.value);
             localStorage.setItem("tab_Save_Complete",JSON.stringify(vari_tab));
            //  let retire_today = localStorage.getItem("tab_tache_Today");
            //  let Usful_tab_today = JSON.parse(retire_today);
            //  Usful_tab_today.pop(newInput.value);
            }
            
        */
          
    }else{
// --------------------  NB ------------------
for(let i = 0 ; i<tab_tache_Today.length;i++){
            if(tab_tache_Today[i].value === selection){
                tab_tache_Today[i].value = "";
            tab_tache_Today[i].placeholder = "----vide---";
            // without_reload = localStorage.getItem("tab_tache_Today");
            // let vrai_table  = JSON.parse(without_reload);
            // vrai_table.push(tab_tache_Today[i].value);
            // localStorage.setItem("tab_tache_Today",JSON.stringify(vrai_table));
            break;
       }
    }
         without_reload = localStorage.getItem("tab_tache_Today");
            let vrai_table1  = JSON.parse(without_reload);
            // TD_length = vrai_table1.length;
            // console.log(TD_length);
            for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                    vrai_table1.splice(j,1,"");
                    //  TD_length = vrai_table1.length + 1;
                    // TD_length = TD_length +1;
                    break;
            }
            }
            localStorage.setItem("tab_tache_Today",JSON.stringify(vrai_table1));

//  ----------------------4li el lvug v5bar Ce jour  kanu ymci e3ud chi 3ad complet  matle v la page w latle localStorag 

let test_div_complet =0;//mkivni drtu ndur kani n3rv kanu jbr blasse vide wll
        let test = 0 ;///mkivni drtu kani ncontroli 4li yndav el tab_Save_complete v locaLstrorage
        // mkivni drtu Yak kane ntm div complet mavihe blasse vide 
        for(let i=0 ; i<tab_Save_Complete.length;i++) {
            if(tab_Save_Complete[i].value === ""){
                tab_Save_Complete[i].value = localStorage.getItem(selection) ;
                // mkivni drtu ha4e pour tableau eli v locaLstorage yak kanhm i3udu kiv meme taille et meme element b3d reload 
                without_reload = localStorage.getItem("tab_Save_Complete");
            let vrai_table  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table.length;j++){
                if(vrai_table[j] === ""){
                    vrai_table[j] = tab_Save_Complete[i].value;
                    localStorage.setItem("tab_Save_Complete",JSON.stringify(vrai_table));
                    test++;
                    break;
                //   localStorage.setItem("tab_Save_Complete",JSON.stringify(vrai_table));
                //   break;
            }
        }
        if(test !== 1){
            vrai_table.push(tab_Save_Complete[i].value);
                  localStorage.setItem("tab_Save_Complete",JSON.stringify(vrai_table));
                  
        }
        test_div_complet++;
        break;

        }
    }
    if(test_div_complet !== 1){
div_contenent.value = localStorage.getItem(selection) ;
tab_Save_Complete.push( div_contenent);
tab_tache_Completed_value.push(div_contenent.value);
localStorage.setItem("tab_Save_Complete",JSON.stringify(tab_tache_Completed_value));
    }
  
        /*
        div_contenent.value = localStorage.getItem(selection) ;
        tab_Save_Complete.push( div_contenent);
        tab_tache_Completed_value.push(div_contenent.value);
         localStorage.setItem("tab_Save_Complete",JSON.stringify(tab_tache_Completed_value));
       for(let i = 0 ; i<tab_tache_Today.length;i++){
            if(tab_tache_Today[i].value === selection){
                tab_tache_Today[i].value = "";
            tab_tache_Today[i].placeholder = "----vide---";
            // without_reload = localStorage.getItem("tab_tache_Today");
            // let vrai_table  = JSON.parse(without_reload);
            // vrai_table.push(tab_tache_Today[i].value);
            // localStorage.setItem("tab_tache_Today",JSON.stringify(vrai_table));
            break;
       }
    }
         without_reload = localStorage.getItem("tab_tache_Today");
            let vrai_table1  = JSON.parse(without_reload);
            // TD_length = vrai_table1.length;
            // console.log(TD_length);
            for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                    vrai_table1.splice(j,1,"");
                    //  TD_length = vrai_table1.length + 1;
                    // TD_length = TD_length +1;
                    break;
            }
            }
            localStorage.setItem("tab_tache_Today",JSON.stringify(vrai_table1));
        
            // without_reload = localStorage.getItem("tab_tache_Today");
            // let vrai_table  = JSON.parse(without_reload);
            // vrai_table.push(tab_tache_Today[i].value);
            // localStorage.setItem("tab_tache_Today",JSON.stringify(vrai_table));
            //  vrai_table1[j] = "";
            //  vrai_table1[j].placeholder = "---vide---";
            //  let vrai_table  = JSON.parse(without_reload);
            // vrai_table1.pop(tab_tache_Today[i].value);
             // }
             */
    }
 } else{
     alert(" il faut verifier cette tâche n'existe pas dans la liste des tâches prévues d'aujourdhui  ");
    }
}else{
    return;
}

}


// ----------------❌❌❌❌❌❌ Annulé une tâche Aujourdhui ❌❌❌❌❌❌---------
function cancel_Task_Today(){
    let listen =0;
 compt =0;
 let est_ceque_rytblasse_saybe_v_div_user_Canceled =0;
let selection = prompt("les quelles est annullé ?");
let div_contenent = document.getElementById("canceled_tache");
if(selection !== "" && selection !== null){
for(let i = 0 ; i<tab_tache_Today.length;i++){
    if(tab_tache_Today[i].value === selection){
        compt++;
        break;
    }
}
if(compt!== 0){
        if(div_contenent.value){
        const newInput =  document.createElement("input");
        newInput.value = localStorage.getItem(selection);
        if(newInput.value){
// ------------------------------ Pour man5li blasse mavihe chi l3le tucreye blasse w vm w7de saybe 
        for(let i = 0 ; i<tab_tache_Today.length;i++){
            if(tab_tache_Today[i].value === selection){
            // ajoutytu ane 8rk pour ferivier mon idee
                // test = tab_tache_Today[i];
            tab_tache_Today[i].value = "";
            tab_tache_Today[i].placeholder = "----vide---";
            break;
        }

}
   // yak n3dl 4li v localStorage w 4li ira3ih vih user wa7d yak i3ud taille w7d 3nd reload d'une page 
   without_reload = localStorage.getItem("tab_tache_Today");
            let vrai_table1  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                    vrai_table1.splice(j,1,"");
                    break;
        }
         }
        
        // console.log(TD_length);
            localStorage.setItem("tab_tache_Today",JSON.stringify(vrai_table1));
            // ------------------------  ////
for(let t=0;t<tab_Canseled.length;t++){
                    if(tab_Canseled[t].value === ""){
                        tab_Canseled[t].value = newInput.value;
                        let temp = localStorage.getItem("tab_Canseled");
                        let vari_tab = JSON.parse(temp);
                        for(let j=0;j<vari_tab.length;j++){
                if(vari_tab[j] === ""){
                    vari_tab[j] = tab_Canseled[t].value;
                    localStorage.setItem("tab_Canseled",JSON.stringify(vari_tab));
                     listen++;
                    break;
                }
            } 
            est_ceque_rytblasse_saybe_v_div_user_Canceled++;
                break;
                    }
                }
                // complet.appendChild(newInput);
                if(listen !== 1){
                    if(est_ceque_rytblasse_saybe_v_div_user_Canceled ===0){
                     tab_Canseled.push(newInput);
                      tab_tache_Canceled_value.push(newInput.value);
                       let temp = localStorage.getItem("tab_Canseled");
                    let vari_tab = JSON.parse(temp);
                    vari_tab.push(newInput.value);
                   localStorage.setItem("tab_Canseled",JSON.stringify(vari_tab));
                   cancel.appendChild(newInput);
                    }
                    // else{
                    //   complet.appendChild(newInput);
                        // tab_tache_Completed_value.push(newInput.value);
                    //    let temp = localStorage.getItem("tab_Save_Complete");
                    // let vari_tab = JSON.parse(temp);
                    // vari_tab.push(newInput.value);
                //    localStorage.setItem("tab_Save_Complete",JSON.stringify(vari_tab));
                    // }
                }

            }    
 /*
             cancel.appendChild(newInput);
             tab_Canseled.push(newInput);
             tab_canceled_Today.push(newInput.value);
             tab_tache_Canceled_value.push(newInput.value);
             let temp = localStorage.getItem("tab_Canseled");
             let vari_tab = JSON.parse(temp);
             vari_tab.push(newInput.value);
             localStorage.setItem("tab_Canseled",JSON.stringify(vari_tab));
            }
             */
        }else{
 // -----------Ela pour garder bn mat3ud vm blasse mustye w hiye mavihe chi
                 

for(let i = 0 ; i<tab_tache_Today.length;i++){
        if(tab_tache_Today[i].value === selection){
            tab_tache_Today[i].value = "";
            tab_tache_Today[i].placeholder = "----vide---";
            break;
        }
    }
    without_reload = localStorage.getItem("tab_tache_Today");
            let vrai_table1  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                    vrai_table1.splice(j,1,"");
                    break;
                    // TD_length = vrai_table1.length + 1;
                    // TD_length = TD_length -1;
            }
        }
        // console.log(TD_length);
            localStorage.setItem("tab_tache_Today",JSON.stringify(vrai_table1));


 // --------------------------------
 let test_div_canceled =0;//mkivni drtu ndur kani n3rv kanu jbr blasse vide wll
        let test = 0 ;///mkivni drtu kani ncontroli 4li yndav el tab_Save_complete v locaLstrorage
        // mkivni drtu Yak kane ntm div complet mavihe blasse vide 
        for(let i=0 ; i<tab_Canseled.length;i++) {
            if(tab_Canseled[i].value === ""){
                tab_Canseled[i].value = localStorage.getItem(selection) ;
                // mkivni drtu ha4e pour tableau eli v locaLstorage yak kanhm i3udu kiv meme taille et meme element b3d reload 
                without_reload = localStorage.getItem("tab_Canseled");
            let vrai_table  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table.length;j++){
                if(vrai_table[j] === ""){
                    vrai_table[j] = tab_Canseled[i].value;
                    localStorage.setItem("tab_Canseled",JSON.stringify(vrai_table));
                    test++;
                    break;
                //   localStorage.setItem("tab_Save_Complete",JSON.stringify(vrai_table));
                //   break;
            }
        }
        if(test !== 1){
            vrai_table.push(tab_Canseled[i].value);
                  localStorage.setItem("tab_Canseled",JSON.stringify(vrai_table));
                  
        }
        test_div_canceled++;
        break;

        }
    }
    if(test_div_canceled !== 1){
div_contenent.value = localStorage.getItem(selection) ;
tab_Canseled.push( div_contenent);
tab_tache_Canceled_value .push(div_contenent.value);
localStorage.setItem("tab_Canseled",JSON.stringify(tab_tache_Canceled_value ));
    }

       /* div_contenent.value = localStorage.getItem(selection) ;
        tab_Canseled.push(div_contenent);
        tab_canceled_Today.push(selection);
        tab_tache_Canceled_value.push(div_contenent.value );
        // localStorage.setItem
        // let temp = localStorage.getItem("tab_Canseled");
        // let vari_tab = JSON.parse(temp);
        // vari_tab.push(newInput.value);
        localStorage.setItem("tab_Canseled",JSON.stringify(tab_tache_Canceled_value));
        // ajouter par moi !!
        // tacheLyumelianuulate = document.getElementById("today_tache");
        // ancienne_valeur_detachelyum = selection;
         // just test 
        // cons_test = document.getElementById("canceled_tache");
        // tab_canceled_Today.push(div_contenent);
        // tab_Canseled.push(div_contenent);
       for(let i = 0 ; i<tab_tache_Today.length;i++){
        if(tab_tache_Today[i].value === selection){
            tab_tache_Today[i].value = "";
            tab_tache_Today[i].placeholder = "----vide---";
            break;
        }
    }
    without_reload = localStorage.getItem("tab_tache_Today");
            let vrai_table1  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                    vrai_table1.splice(j,1,"");
                    break;
                    // TD_length = vrai_table1.length + 1;
                    // TD_length = TD_length -1;
            }
        }
        // console.log(TD_length);
            localStorage.setItem("tab_tache_Today",JSON.stringify(vrai_table1));

}*/
}         
}else{
alert(" il faut verifier cette tâche n'existe pas dans la liste des tâches prévues d'aujourdhui  ");
}
}else{
    return;
}
} 

// ➕➕➕ Ajout task Demain ➕➕➕---------------
function addTask_Tomrrow(){
    let note = prompt(" chèr utilsateur veuillez entrer votre tâches pour Demain");
     if(note !== "" && note !== null){
        localStorage.setItem(note,note);
        let div_contenent = document.getElementById("tomorrow_tache");
        if(div_contenent.value){
        for(let i = 0 ; i<tab_tache_Tomorrow.length;i++){
        if(tab_tache_Tomorrow[i].value === note){
            alert("il est déja là");
            return;
    }
}
for(let i = 0 ; i<tab_tache_Tomorrow.length;i++){
        if(tab_tache_Tomorrow[i].value === ""){
            tab_tache_Tomorrow[i].value = localStorage.getItem(note);
             without_reload = localStorage.getItem("tab_tache_Tomorrow");
              let vrai_table  = JSON.parse(without_reload);
               for(let j=0;j<vrai_table.length;j++){
                  if(vrai_table[j] === ""){
                    vrai_table[j] = tab_tache_Tomorrow[i].value;
                    localStorage.setItem("tab_tache_Tomorrow",JSON.stringify(vrai_table));
            return;
        }
    }
    vrai_table.push(tab_tache_Tomorrow[i].value);
     localStorage.setItem("tab_tache_Tomorrow",JSON.stringify(vrai_table));
                  return;
}
}
    const newInput =  document.createElement("input");
        newInput.value = localStorage.getItem(note);
       newInput.name = note;
       div2.appendChild(newInput);
       tab_tache_Tomorrow.push(newInput);
       // commencyne nstoku v localeStorage yak ngrduh 
/*
       let temp_TM = localStorage.getItem("tab_tache_Tomorrow");
       let new_tab_TM = JSON.parse(temp_TM);
       new_tab_TM.push(newInput.value);
       localStorage.setItem("tab_tache_Tomorrow",JSON.stringify(new_tab_TM));
       */
      //------------ NB --------------
       without_reload = localStorage.getItem("tab_tache_Tomorrow");
       let vrai_table  = JSON.parse(without_reload);
        vrai_table.push(newInput.value);
        localStorage.setItem("tab_tache_Tomorrow",JSON.stringify(vrai_table));
        // -------- NB --------------
}else{
     for(let i = 0 ; i<tab_tache_Tomorrow.length;i++){
        if(tab_tache_Tomorrow[i].value === ""){
            tab_tache_Tomorrow[i].value = localStorage.getItem(note);
            without_reload = localStorage.getItem("tab_tache_Tomorrow");
            let vrai_table  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table.length;j++){
                if(vrai_table[j] === ""){
                    vrai_table[j] = tab_tache_Tomorrow[i].value;
                    localStorage.setItem("tab_tache_Tomorrow",JSON.stringify(vrai_table));
                    return;
                }
            }
             vrai_table.push(tab_tache_Tomorrow[i].value);
                  localStorage.setItem("tab_tache_Tomorrow",JSON.stringify(vrai_table));
                  return;
        }
    }
    div_contenent.value = localStorage.getItem(note) ;
      tab_tache_Tomorrow.push(div_contenent);
      tab_tache_Tomorrow_value.push(div_contenent.value);
      localStorage.setItem("tab_tache_Tomorrow",JSON.stringify(tab_tache_Tomorrow_value));
    }
     }else{
    // alert("autre fois incha'allah ");
    return;
}
}

// ---------------✅✅✅✅✅✅ task Demain completed ✅✅✅✅✅✅------------
function Task_completed_Tomorrow(){
     let listen =0;
    let compt =0;
    let est_ceque_rytblasse_saybe_v_div_user_complet =0;
    let selection = prompt("les quelles est completé ?");
    let div_contenent = document.getElementById("complete_tache");
    if(selection !== "" && selection !== null){
    for(let i = 0 ; i<tab_tache_Tomorrow.length;i++){
        if(tab_tache_Tomorrow[i].value === selection){
            compt++;
            break;
        }
    }
    if(compt!== 0){ 
            if(div_contenent.value){
              const newInput =  document.createElement("input");
              newInput.value= localStorage.getItem(selection);
              newInput.name = localStorage.getItem(selection);
             if(newInput.value ){

// -------------------- kan itm chi completer yngl3 mn Demain w mn LocalStorage ---------
for(let i = 0 ; i<tab_tache_Tomorrow.length;i++){
            if(tab_tache_Tomorrow[i].value === selection){
            tab_tache_Tomorrow[i].value = "";
            tab_tache_Tomorrow[i].placeholder = "----vide---";
            break;
        }
}
without_reload = localStorage.getItem("tab_tache_Tomorrow");
            let vrai_table1  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                    vrai_table1.splice(j,1,"");
                    break;
                    // TD_length = vrai_table1.length + 1;
                    // TD_length = TD_length -1;
            }
        }
        localStorage.setItem("tab_tache_Tomorrow",JSON.stringify(vrai_table1));
// -----------------------
for(let t=0;t<tab_Save_Complete.length;t++){
                    if(tab_Save_Complete[t].value === ""){
                        tab_Save_Complete[t].value = newInput.value;
                        let temp = localStorage.getItem("tab_Save_Complete");
                        let vari_tab = JSON.parse(temp);
                        for(let j=0;j<vari_tab.length;j++){
                if(vari_tab[j] === ""){
                    vari_tab[j] = tab_Save_Complete[t].value;
                    localStorage.setItem("tab_Save_Complete",JSON.stringify(vari_tab));
                     listen++;
                    break;
                }
            } 
            est_ceque_rytblasse_saybe_v_div_user_complet++;
                break;
                    }
                }
                // complet.appendChild(newInput);
                if(listen !== 1){
                    if(est_ceque_rytblasse_saybe_v_div_user_complet ===0){
                     tab_Save_Complete.push(newInput);
                      tab_tache_Completed_value.push(newInput.value);
                       let temp = localStorage.getItem("tab_Save_Complete");
                    let vari_tab = JSON.parse(temp);
                    vari_tab.push(newInput.value);
                   localStorage.setItem("tab_Save_Complete",JSON.stringify(vari_tab));
                   complet.appendChild(newInput);
                    }
                    // else{
                    //   complet.appendChild(newInput);
                        // tab_tache_Completed_value.push(newInput.value);
                    //    let temp = localStorage.getItem("tab_Save_Complete");
                    // let vari_tab = JSON.parse(temp);
                    // vari_tab.push(newInput.value);
                //    localStorage.setItem("tab_Save_Complete",JSON.stringify(vari_tab));
                    // }
                }

            }    

          /*   complet.appendChild(newInput);
             tab_Save_Complete.push(newInput);
             tab_tache_Completed_value.push(newInput.value);
             let temp = localStorage.getItem("tab_Save_Complete");
             let vari_tab = JSON.parse(temp);
             vari_tab.push(newInput.value);
             localStorage.setItem("tab_Save_Complete",JSON.stringify(vari_tab));
            }
            for(let i = 0 ; i<tab_tache_Tomorrow.length;i++){
            if(tab_tache_Tomorrow[i].value === selection){
            tab_tache_Tomorrow[i].value = "";
            tab_tache_Tomorrow[i].placeholder = "----vide---";
            break;
        }
}
without_reload = localStorage.getItem("tab_tache_Tomorrow");
            let vrai_table1  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                    vrai_table1.splice(j,1,"");
                    break;
                    // TD_length = vrai_table1.length + 1;
                    // TD_length = TD_length -1;
            }
        }
        localStorage.setItem("tab_tache_Tomorrow",JSON.stringify(vrai_table1));
        */
}else{
    // ------------------------ 
for(let i = 0 ; i<tab_tache_Tomorrow.length;i++){
            if(tab_tache_Tomorrow[i].value === selection){
            tab_tache_Tomorrow[i].value = "";
            tab_tache_Tomorrow[i].placeholder = "----vide---";
            break;
        }
}
without_reload = localStorage.getItem("tab_tache_Tomorrow");
            let vrai_table1  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                    vrai_table1.splice(j,1,"");
                    break;
                    // TD_length = vrai_table1.length + 1;
                    // TD_length = TD_length -1;
            }
        }
        localStorage.setItem("tab_tache_Tomorrow",JSON.stringify(vrai_table1));
    // ----------------------
    let test_div_complet =0;//mkivni drtu ndur kani n3rv kanu jbr blasse vide wll
        let test = 0 ;///mkivni drtu kani ncontroli 4li yndav el tab_Save_complete v locaLstrorage
        // mkivni drtu Yak kane ntm div complet mavihe blasse vide 
        for(let i=0 ; i<tab_Save_Complete.length;i++) {
            if(tab_Save_Complete[i].value === ""){
                tab_Save_Complete[i].value = localStorage.getItem(selection) ;
                // mkivni drtu ha4e pour tableau eli v locaLstorage yak kanhm i3udu kiv meme taille et meme element b3d reload 
                without_reload = localStorage.getItem("tab_Save_Complete");
            let vrai_table  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table.length;j++){
                if(vrai_table[j] === ""){
                    vrai_table[j] = tab_Save_Complete[i].value;
                    localStorage.setItem("tab_Save_Complete",JSON.stringify(vrai_table));
                    test++;
                    break;
                //   localStorage.setItem("tab_Save_Complete",JSON.stringify(vrai_table));
                //   break;
            }
        }
        if(test !== 1){
            vrai_table.push(tab_Save_Complete[i].value);
                  localStorage.setItem("tab_Save_Complete",JSON.stringify(vrai_table));
                  
        }
        test_div_complet++;
        break;

        }
    }
    if(test_div_complet !== 1){
div_contenent.value = localStorage.getItem(selection) ;
tab_Save_Complete.push( div_contenent);
tab_tache_Completed_value.push(div_contenent.value);
localStorage.setItem("tab_Save_Complete",JSON.stringify(tab_tache_Completed_value));
    }
    /*
        div_contenent.value = localStorage.getItem(selection) ;
        tab_Save_Complete.push( div_contenent);
         tab_tache_Completed_value.push(div_contenent.value);
         localStorage.setItem("tab_Save_Complete",JSON.stringify(tab_tache_Completed_value));
       for(let i = 0 ; i<tab_tache_Tomorrow.length;i++){
        if(tab_tache_Tomorrow[i].value === selection){
            tab_tache_Tomorrow[i].value = "";
            tab_tache_Tomorrow[i].placeholder = "----vide---";
            break;
        }
  }
  without_reload = localStorage.getItem("tab_tache_Tomorrow");
            let vrai_table1  = JSON.parse(without_reload);
            // TD_length = vrai_table1.length;
            // console.log(TD_length);
            for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                    vrai_table1.splice(j,1,"");
                    //  TD_length = vrai_table1.length + 1;
                    // TD_length = TD_length +1;
                    break;
            }
            }
            localStorage.setItem("tab_tache_Tomorrow",JSON.stringify(vrai_table1));
           */ 
    }
 } else{
     alert(" il faut verifier cette tâche n'existe pas dans la liste des tâches prévues  Demain ");
    }
}else{
    return;
}
}

// ----------------❌❌❌❌❌❌ Annulé une tâche prevus demain ❌❌❌❌❌❌---------
function cancel_Task_Tomorrow(){
    let listen =0;
    let est_ceque_rytblasse_saybe_v_div_user_Canceled =0;
let compt =0;
// let cancel = document.getElementById("canceled");
let selection = prompt("les quelles est annullé ?");
let div_contenent = document.getElementById("canceled_tache");
if(selection !== "" && selection !== null){
for(let i = 0 ; i<tab_tache_Tomorrow.length;i++){
    if(tab_tache_Tomorrow[i].value === selection){
        compt++;
        break;
    }
}
if(compt!== 0){
        if(div_contenent.value){
        const newInput =  document.createElement("input");
        newInput.value = localStorage.getItem(selection);
       newInput.value =  localStorage.getItem(selection);
        if(newInput.value){
 // ------------------ Pour man5li blasse mavihe chi l3le tucreye blasse w vm w7de saybe 
 for(let i = 0 ; i<tab_tache_Tomorrow.length;i++){
            if(tab_tache_Tomorrow[i].value === selection){
            tab_tache_Tomorrow[i].value = "";
            tab_tache_Tomorrow[i].placeholder = "----vide---";
            break;
        }
}
without_reload = localStorage.getItem("tab_tache_Tomorrow");
            let vrai_table1  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                    vrai_table1.splice(j,1,"");
                    break;
                    // TD_length = vrai_table1.length + 1;
                    // TD_length = TD_length -1;
            }
        }
        localStorage.setItem("tab_tache_Tomorrow",JSON.stringify(vrai_table1));
        // ----------------------
        for(let t=0;t<tab_Canseled.length;t++){
                    if(tab_Canseled[t].value === ""){
                        tab_Canseled[t].value = newInput.value;
                        let temp = localStorage.getItem("tab_Canseled");
                        let vari_tab = JSON.parse(temp);
                        for(let j=0;j<vari_tab.length;j++){
                if(vari_tab[j] === ""){
                    vari_tab[j] = tab_Canseled[t].value;
                    localStorage.setItem("tab_Canseled",JSON.stringify(vari_tab));
                     listen++;
                    break;
                }
            } 
            est_ceque_rytblasse_saybe_v_div_user_Canceled++;
                break;
                    }
                }
                // complet.appendChild(newInput);
                if(listen !== 1){
                    if(est_ceque_rytblasse_saybe_v_div_user_Canceled ===0){
                     tab_Canseled.push(newInput);
                      tab_tache_Canceled_value.push(newInput.value);
                       let temp = localStorage.getItem("tab_Canseled");
                    let vari_tab = JSON.parse(temp);
                    vari_tab.push(newInput.value);
                   localStorage.setItem("tab_Canseled",JSON.stringify(vari_tab));
                   cancel.appendChild(newInput);
                    }
                    // else{
                    //   complet.appendChild(newInput);
                        // tab_tache_Completed_value.push(newInput.value);
                    //    let temp = localStorage.getItem("tab_Save_Complete");
                    // let vari_tab = JSON.parse(temp);
                    // vari_tab.push(newInput.value);
                //    localStorage.setItem("tab_Save_Complete",JSON.stringify(vari_tab));
                    // }
                }

            }    

 /*
             cancel.appendChild(newInput);
             tab_Canseled.push(newInput);
             tab_canceled_Tmorrow.push(newInput.value);
             tab_tache_Canceled_value.push(newInput.value);
            let temp = localStorage.getItem("tab_Canseled");
             let vari_tab = JSON.parse(temp);
             vari_tab.push(newInput.value);
             localStorage.setItem("tab_Canseled",JSON.stringify(vari_tab));
            }
        for(let i = 0 ; i<tab_tache_Tomorrow.length;i++){
            if(tab_tache_Tomorrow[i].value === selection){
            tab_tache_Tomorrow[i].value = "";
            tab_tache_Tomorrow[i].placeholder = "----vide---";
            break;
        }
}
without_reload = localStorage.getItem("tab_tache_Tomorrow");
let vrai_table1  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                    vrai_table1.splice(j,1,"");
                    break;
        }
         }
         localStorage.setItem("tab_tache_Tomorrow",JSON.stringify(vrai_table1));
   */      

}else{
     //----------------- Ela pour garder bn mat3ud vm blasse mustye w hiye mavihe chi 
     for(let i = 0 ; i<tab_tache_Tomorrow.length;i++){
            if(tab_tache_Tomorrow[i].value === selection){
            tab_tache_Tomorrow[i].value = "";
            tab_tache_Tomorrow[i].placeholder = "----vide---";
            break;
        }
}
without_reload = localStorage.getItem("tab_tache_Tomorrow");
            let vrai_table1  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                    vrai_table1.splice(j,1,"");
                    break;
                    // TD_length = vrai_table1.length + 1;
                    // TD_length = TD_length -1;
            }
        }
        localStorage.setItem("tab_tache_Tomorrow",JSON.stringify(vrai_table1));
        // --------------------
         let test_div_canceled =0;//mkivni drtu ndur kani n3rv kanu jbr blasse vide wll
        let test = 0 ;///mkivni drtu kani ncontroli 4li yndav el tab_Save_complete v locaLstrorage
        // mkivni drtu Yak kane ntm div complet mavihe blasse vide 
        for(let i=0 ; i<tab_Canseled.length;i++) {
            if(tab_Canseled[i].value === ""){
                tab_Canseled[i].value = localStorage.getItem(selection) ;
                // mkivni drtu ha4e pour tableau eli v locaLstorage yak kanhm i3udu kiv meme taille et meme element b3d reload 
                without_reload = localStorage.getItem("tab_Canseled");
            let vrai_table  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table.length;j++){
                if(vrai_table[j] === ""){
                    vrai_table[j] = tab_Canseled[i].value;
                    localStorage.setItem("tab_Canseled",JSON.stringify(vrai_table));
                    test++;
                    break;
                //   localStorage.setItem("tab_Save_Complete",JSON.stringify(vrai_table));
                //   break;
            }
        }
        if(test !== 1){
            vrai_table.push(tab_Canseled[i].value);
                  localStorage.setItem("tab_Canseled",JSON.stringify(vrai_table));
                  
        }
        test_div_canceled++;
        break;

        }
    }
    if(test_div_canceled !== 1){
div_contenent.value = localStorage.getItem(selection) ;
tab_Canseled.push( div_contenent);
tab_tache_Canceled_value .push(div_contenent.value);
localStorage.setItem("tab_Canseled",JSON.stringify(tab_tache_Canceled_value ));
    }
    /*
        div_contenent.value = localStorage.getItem(selection) ;
        tab_Canseled.push(div_contenent );
        tab_canceled_Tmorrow.push(selection);
        tab_tache_Canceled_value.push(div_contenent.value );
        localStorage.setItem("tab_Canseled",JSON.stringify(tab_tache_Canceled_value));
       for(let i = 0 ; i<tab_tache_Tomorrow.length;i++){
        if(tab_tache_Tomorrow[i].value === selection){
            tab_tache_Tomorrow[i].value = "";
            tab_tache_Tomorrow[i].placeholder = "----vide---";
            break;
        }
    }
    without_reload = localStorage.getItem("tab_tache_Tomorrow");
     let vrai_table1  = JSON.parse(without_reload);
     for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                    vrai_table1.splice(j,1,"");
                    break;

}
     }
     localStorage.setItem("tab_tache_Tomorrow",JSON.stringify(vrai_table1));
     */
}
}else{
alert(" il faut verifier cette tâche n'existe pas dans la liste des tâches prévues au Demain  ");
}
} 
else{
    return;
}

}
 // ➕➕➕ Ajout task Aprés 7 jours  ➕➕➕---------------
function addTask_later7_days(){
      let note = prompt(" chèr utilsateur veuillez entrer votre tâches prévues aprés 7 jours ");
      if(note !== "" && note !== null){
        localStorage.setItem(note,note);
 let div_contenent = document.getElementById("Ap7j_tache");
        if(div_contenent.value){
        for(let i = 0 ; i<tab_tache_7D.length;i++){
        if(tab_tache_7D[i].value === note){
            alert("il est déja là");
            return;
    }
}
for(let i = 0 ; i<tab_tache_7D.length;i++){
        if(tab_tache_7D[i].value === ""){
            tab_tache_7D[i].value = localStorage.getItem(note);
            without_reload = localStorage.getItem("tab_tache_7D");
              let vrai_table  = JSON.parse(without_reload);
               for(let j=0;j<vrai_table.length;j++){
                  if(vrai_table[j] === ""){
                    vrai_table[j] = tab_tache_7D[i].value;
                    localStorage.setItem("tab_tache_7D",JSON.stringify(vrai_table));
            return;
        }
            
        }
        vrai_table.push(tab_tache_7D[i].value);
     localStorage.setItem("tab_tache_7D",JSON.stringify(vrai_table));
                  return;

    }
}
    const newInput =  document.createElement("input");
        newInput.value = localStorage.getItem(note);
       newInput.name = note;
       div3.appendChild(newInput);
       tab_tache_7D.push(newInput);
    //    let temp = localStorage.getItem("tab_tache_7D");
    //    let vari_tab = JSON.parse(temp);
    //    vari_tab.push(newInput.value);
    //    localStorage.setItem("tab_tache_7D",JSON.stringify(vari_tab))
    without_reload = localStorage.getItem("tab_tache_7D");
       let vrai_table  = JSON.parse(without_reload);
        vrai_table.push(newInput.value);
        localStorage.setItem("tab_tache_7D",JSON.stringify(vrai_table));
}else{
     for(let i = 0 ; i<tab_tache_7D.length;i++){
        if(tab_tache_7D[i].value === ""){
            tab_tache_7D[i].value = localStorage.getItem(note);
            without_reload = localStorage.getItem("tab_tache_7D");
            let vrai_table  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table.length;j++){
                if(vrai_table[j] === ""){
                    vrai_table[j] = tab_tache_7D[i].value;
                    localStorage.setItem("tab_tache_7D",JSON.stringify(vrai_table));
                    return;
                }
            }
             vrai_table.push(tab_tache_7D[i].value);
                  localStorage.setItem("tab_tache_7D",JSON.stringify(vrai_table));
                  return;
            
        }
    }
    div_contenent.value = localStorage.getItem(note) ;
      tab_tache_7D.push(div_contenent);
      tab_tache_7D_value.push(div_contenent.value);
      localStorage.setItem("tab_tache_7D",JSON.stringify(tab_tache_7D_value));

    }
    }else{
    
    return;
}
}
// ---------------✅✅✅✅✅✅ task apres 7jours  complete without prediction✅✅✅✅✅✅----------
function Task_completed_7D(){
    let listen =0;
    let est_ceque_rytblasse_saybe_v_div_user_complet =0;
compt =0;
// let complet = document.getElementById("complete");
let selection = prompt("les quelles est completé ?");
let div_contenent = document.getElementById("complete_tache");
if(selection !== "" && selection !== null){
for(let i = 0 ; i<tab_tache_7D.length;i++){
        if(tab_tache_7D[i].value === selection){
            compt++;
            break;
        }
    }
    // verification d'existence du tache completer (est ce que v les taches wll)
    if(compt!== 0){ 
            if(div_contenent.value){
              const newInput =  document.createElement("input");
              newInput.value= localStorage.getItem(selection);
             newInput.name =  localStorage.getItem(selection);
             if(newInput.value ){
// --------------------
for(let i = 0 ; i<tab_tache_7D.length;i++){
            if(tab_tache_7D[i].value === selection){
            tab_tache_7D[i].value = "";
            tab_tache_7D[i].placeholder = "----vide---";
            break;
        }
    }
    without_reload = localStorage.getItem("tab_tache_7D");
            let vrai_table1  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                    vrai_table1.splice(j,1,"");
                    break;
                }
            }
            localStorage.setItem("tab_tache_7D",JSON.stringify(vrai_table1));
            // -----------------
            for(let t=0;t<tab_Save_Complete.length;t++){
                    if(tab_Save_Complete[t].value === ""){
                        tab_Save_Complete[t].value = newInput.value;
                        let temp = localStorage.getItem("tab_Save_Complete");
                        let vari_tab = JSON.parse(temp);
                        for(let j=0;j<vari_tab.length;j++){
                if(vari_tab[j] === ""){
                    vari_tab[j] = tab_Save_Complete[t].value;
                    localStorage.setItem("tab_Save_Complete",JSON.stringify(vari_tab));
                     listen++;
                    break;
                }
            } 
            est_ceque_rytblasse_saybe_v_div_user_complet++;
                break;
                    }
                }
                // complet.appendChild(newInput);
                if(listen !== 1){
                    if(est_ceque_rytblasse_saybe_v_div_user_complet ===0){
                     tab_Save_Complete.push(newInput);
                      tab_tache_Completed_value.push(newInput.value);
                       let temp = localStorage.getItem("tab_Save_Complete");
                    let vari_tab = JSON.parse(temp);
                    vari_tab.push(newInput.value);
                   localStorage.setItem("tab_Save_Complete",JSON.stringify(vari_tab));
                   complet.appendChild(newInput);
                    }
                /*
             complet.appendChild(newInput);
             tab_Save_Complete.push(newInput);
             tab_tache_Completed_value.push(newInput.value);
             let temp = localStorage.getItem("tab_Save_Complete");
             let vari_tab = JSON.parse(temp);
             vari_tab.push(newInput.value);
             localStorage.setItem("tab_Save_Complete",JSON.stringify(vari_tab));
            //  ajoutytu ane 8rk
             /*tab_Save_Complete.forEach(c =>{
              console.log(c.value);
             })
              */
              /*
            }
            for(let i = 0 ; i<tab_tache_7D.length;i++){
            if(tab_tache_7D[i].value === selection){
            tab_tache_7D[i].value = "";
            tab_tache_7D[i].placeholder = "----vide---";
            break;
        }
    }
    without_reload = localStorage.getItem("tab_tache_7D");
            let vrai_table1  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                localStorage.setItem("tab_tache_7D",JSON.stringify(vrai_table1));
                    vrai_table1.splice(j,1,"");
                    break;
                    */
                }
            }
            
    }else{
        for(let i = 0 ; i<tab_tache_7D.length;i++){
            if(tab_tache_7D[i].value === selection){
            tab_tache_7D[i].value = "";
            tab_tache_7D[i].placeholder = "----vide---";
            break;
        }
    }
    without_reload = localStorage.getItem("tab_tache_7D");
            let vrai_table1  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                    vrai_table1.splice(j,1,"");
                    break;
                }
            }
            localStorage.setItem("tab_tache_7D",JSON.stringify(vrai_table1));
            // ---------------------
            let test_div_complet =0;//mkivni drtu ndur kani n3rv kanu jbr blasse vide wll
        let test = 0 ;///mkivni drtu kani ncontroli 4li yndav el tab_Save_complete v locaLstrorage
        // mkivni drtu Yak kane ntm div complet mavihe blasse vide 
        for(let i=0 ; i<tab_Save_Complete.length;i++) {
            if(tab_Save_Complete[i].value === ""){
                tab_Save_Complete[i].value = localStorage.getItem(selection) ;
                // mkivni drtu ha4e pour tableau eli v locaLstorage yak kanhm i3udu kiv meme taille et meme element b3d reload 
                without_reload = localStorage.getItem("tab_Save_Complete");
            let vrai_table  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table.length;j++){
                if(vrai_table[j] === ""){
                    vrai_table[j] = tab_Save_Complete[i].value;
                    localStorage.setItem("tab_Save_Complete",JSON.stringify(vrai_table));
                    test++;
                    break;
                //   localStorage.setItem("tab_Save_Complete",JSON.stringify(vrai_table));
                //   break;
            }
        }
        if(test !== 1){
            vrai_table.push(tab_Save_Complete[i].value);
                  localStorage.setItem("tab_Save_Complete",JSON.stringify(vrai_table));
                  
        }
        test_div_complet++;
        break;

        }
    }
    if(test_div_complet !== 1){
div_contenent.value = localStorage.getItem(selection) ;
tab_Save_Complete.push( div_contenent);
tab_tache_Completed_value.push(div_contenent.value);
localStorage.setItem("tab_Save_Complete",JSON.stringify(tab_tache_Completed_value));
    }
        /*
        div_contenent.value = localStorage.getItem(selection) ;
        tab_Save_Complete.push( div_contenent);
         tab_tache_Completed_value.push(div_contenent.value);
         localStorage.setItem("tab_Save_Complete",JSON.stringify(tab_tache_Completed_value));
       for(let i = 0 ; i<tab_tache_7D.length;i++){
        if(tab_tache_7D[i].value === selection){
            tab_tache_7D[i].value = "";
            tab_tache_7D[i].placeholder = "----vide---";
            break;
        }
        }
        without_reload = localStorage.getItem("tab_tache_7D");
            let vrai_table1  = JSON.parse(without_reload);
            // TD_length = vrai_table1.length;
            // console.log(TD_length);
            for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                    vrai_table1.splice(j,1,"");
                    //  TD_length = vrai_table1.length + 1;
                    // TD_length = TD_length +1;
                    break;
                }
            }
            localStorage.setItem("tab_tache_7D",JSON.stringify(vrai_table1));
            */
    }
 } else{
     alert(" il faut verifier cette tâche n'existe pas dans la liste des tâches prévues aprés sept jours   ");
    }
}else{
    return;
}
}

// ----------------❌❌❌❌❌❌ Annulé une tâche Aprévues aprés sept jours  ❌❌❌❌❌❌---------
function cancel_Task_7D(){
    let listen =0;
compt =0;
let est_ceque_rytblasse_saybe_v_div_user_Canceled =0;
// let cancel = document.getElementById("canceled");
let selection = prompt("les quelles est annullé ?");
let div_contenent = document.getElementById("canceled_tache");
if( selection !== "" && selection !== null){
for(let i = 0 ; i<tab_tache_7D.length;i++){
    if(tab_tache_7D[i].value === selection){
        compt++;
        break;
    }
}
if(compt!== 0){
        if(div_contenent.value){
        const newInput =  document.createElement("input");
        newInput.value = localStorage.getItem(selection);
        newInput.name =  localStorage.getItem(selection);
        if(newInput.value){
  // -------------------------
  for(let i = 0 ; i<tab_tache_7D.length;i++){
            if(tab_tache_7D[i].value === selection){
            tab_tache_7D[i].value = "";
            tab_tache_7D[i].placeholder = "----vide---";
            break;
        }
    }
    without_reload = localStorage.getItem("tab_tache_7D");
            let vrai_table1  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                    vrai_table1.splice(j,1,"");
                    break;
                }
            }
            localStorage.setItem("tab_tache_7D",JSON.stringify(vrai_table1));
            // ---------------------------- //
 for(let t=0;t<tab_Canseled.length;t++){
                    if(tab_Canseled[t].value === ""){
                        tab_Canseled[t].value = newInput.value;
                        let temp = localStorage.getItem("tab_Canseled");
                        let vari_tab = JSON.parse(temp);
                        for(let j=0;j<vari_tab.length;j++){
                if(vari_tab[j] === ""){
                    vari_tab[j] = tab_Canseled[t].value;
                    localStorage.setItem("tab_Canseled",JSON.stringify(vari_tab));
                     listen++;
                    break;
                }
            } 
            est_ceque_rytblasse_saybe_v_div_user_Canceled++;
                break;
                    }
                }
                // complet.appendChild(newInput);
                if(listen !== 1){
                    if(est_ceque_rytblasse_saybe_v_div_user_Canceled ===0){
                     tab_Canseled.push(newInput);
                      tab_tache_Canceled_value.push(newInput.value);
                       let temp = localStorage.getItem("tab_Canseled");
                    let vari_tab = JSON.parse(temp);
                    vari_tab.push(newInput.value);
                   localStorage.setItem("tab_Canseled",JSON.stringify(vari_tab));
                   cancel.appendChild(newInput);
                    }
                }
            }

            /*
             cancel.appendChild(newInput);
             tab_Canseled.push(newInput);
             tab_canceled_AP7D.push(newInput.value);
             tab_tache_Canceled_value.push(newInput.value);
              let temp = localStorage.getItem("tab_Canseled");
             let vari_tab = JSON.parse(temp);
              vari_tab.push(newInput.value);
             localStorage.setItem("tab_Canseled",JSON.stringify(vari_tab));
            }
        for(let i = 0 ; i<tab_tache_7D.length;i++){
            if(tab_tache_7D[i].value === selection){
            tab_tache_7D[i].value = "";
            tab_tache_7D[i].placeholder = "----vide---";
            break;
        }

}
without_reload = localStorage.getItem("tab_tache_7D");
let vrai_table1  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                    vrai_table1.splice(j,1,"");
                    break;
        }
         }
         localStorage.setItem("tab_tache_7D",JSON.stringify(vrai_table1));
}
         */
        }else{
            //----------------- Ela pour garder bn mat3ud vm blasse mustye w hiye mavihe chi
            for(let i = 0 ; i<tab_tache_7D.length;i++){
            if(tab_tache_7D[i].value === selection){
            tab_tache_7D[i].value = "";
            tab_tache_7D[i].placeholder = "----vide---";
            break;
        }
    }
    without_reload = localStorage.getItem("tab_tache_7D");
            let vrai_table1  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                    vrai_table1.splice(j,1,"");
                    break;
                }
            }
            localStorage.setItem("tab_tache_7D",JSON.stringify(vrai_table1));
            // ------------------//

let test_div_canceled =0;//mkivni drtu ndur kani n3rv kanu jbr blasse vide wll
        let test = 0 ;///mkivni drtu kani ncontroli 4li yndav el tab_Save_complete v locaLstrorage
        // mkivni drtu Yak kane ntm div complet mavihe blasse vide 
        for(let i=0 ; i<tab_Canseled.length;i++) {
            if(tab_Canseled[i].value === ""){
                tab_Canseled[i].value = localStorage.getItem(selection) ;
                // mkivni drtu ha4e pour tableau eli v locaLstorage yak kanhm i3udu kiv meme taille et meme element b3d reload 
                without_reload = localStorage.getItem("tab_Canseled");
            let vrai_table  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table.length;j++){
                if(vrai_table[j] === ""){
                    vrai_table[j] = tab_Canseled[i].value;
                    localStorage.setItem("tab_Canseled",JSON.stringify(vrai_table));
                    test++;
                    break;
                //   localStorage.setItem("tab_Save_Complete",JSON.stringify(vrai_table));
                //   break;
            }
        }
        if(test !== 1){
            vrai_table.push(tab_Canseled[i].value);
                  localStorage.setItem("tab_Canseled",JSON.stringify(vrai_table));
                  
        }
        test_div_canceled++;
        break;

        }
    }
    if(test_div_canceled !== 1){
div_contenent.value = localStorage.getItem(selection) ;
tab_Canseled.push( div_contenent);
tab_tache_Canceled_value .push(div_contenent.value);
localStorage.setItem("tab_Canseled",JSON.stringify(tab_tache_Canceled_value ));
    }
            /*
        div_contenent.value = localStorage.getItem(selection) ;
        tab_Canseled.push(div_contenent );
        tab_canceled_AP7D.push(selection);
        tab_tache_Canceled_value.push(div_contenent.value );
        localStorage.setItem("tab_Canseled",JSON.stringify(tab_tache_Canceled_value));
       for(let i = 0 ; i<tab_tache_7D.length;i++){
        if(tab_tache_7D[i].value === selection){
            tab_tache_7D[i].value = "";
            tab_tache_7D[i].placeholder = "----vide---";
            break;
        }
    }
    without_reload = localStorage.getItem("tab_tache_7D");
     let vrai_table1  = JSON.parse(without_reload);
     for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                    vrai_table1.splice(j,1,"");
                    break;

}
     }
     localStorage.setItem("tab_tache_7D",JSON.stringify(vrai_table1));
*/
}
}else{
alert(" il faut verifier cette tâche n'existe pas dans la liste des tâches prévues aprés 7 jours  "); 
} 
}else{
    return;
}
}

// ➕➕➕ Ajout task pour les faire parfois (pour rappelez ) ➕➕➕---------------
function addTask_Parfois(){
    let note = prompt(" chèr utilsateur veuillez entrer votre tâches pour Demain");
     if(note !== "" && note !== null){
        localStorage.setItem(note,note);
        let div_contenent = document.getElementById("somtime_tache");
        if(div_contenent.value){
        for(let i = 0 ; i<tab_Parfois.length;i++){
        if(tab_Parfois[i].value === note){
            alert("il est déja là");
            return;
    }
}
for(let i = 0 ; i<tab_Parfois.length;i++){
        if(tab_Parfois[i].value === ""){
            tab_Parfois[i].value = localStorage.getItem(note);
             without_reload = localStorage.getItem("tab_Parfois");
            let vrai_table  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table.length;j++){
                if(vrai_table[j] === ""){
                    vrai_table[j] = tab_Parfois[i].value;
                    localStorage.setItem("tab_Parfois",JSON.stringify(vrai_table));
                    return;
                }
            }
                  vrai_table.push(tab_Parfois[i].value);
                  localStorage.setItem("tab_Parfois",JSON.stringify(vrai_table));
                  return;
                
            }
        }
           const newInput =  document.createElement("input");
        newInput.value = localStorage.getItem(note);
       newInput.name = note;
       div4.appendChild(newInput);
       tab_Parfois.push(newInput);
       without_reload = localStorage.getItem("tab_Parfois");
       let vrai_table  = JSON.parse(without_reload);
        vrai_table.push(newInput.value);
        localStorage.setItem("tab_Parfois",JSON.stringify(vrai_table));

        // }
        /*
    }
    
       let temp = localStorage.getItem("tab_Parfois");
       let vari_tab = JSON.parse(temp);
       vari_tab.push(newInput.value);
       localStorage.setItem("tab_Parfois",JSON.stringify(vari_tab))
       */
       }else{
     for(let i = 0 ; i<tab_Parfois.length;i++){
        if(tab_Parfois[i].value === ""){
            tab_Parfois[i].value = localStorage.getItem(note);
            // return;
            without_reload = localStorage.getItem("tab_Parfois");
            let vrai_table  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table.length;j++){
                if(vrai_table[j] === ""){
                    vrai_table[j] = tab_Parfois[i].value;
                    localStorage.setItem("tab_Parfois",JSON.stringify(vrai_table));
                    return;
                }
            }
                  vrai_table.push(tab_Parfois[i].value);
                  localStorage.setItem("tab_Parfois",JSON.stringify(vrai_table));
                  return;
        }
        }
    
    div_contenent.value = localStorage.getItem(note) ;
      tab_Parfois.push(div_contenent);
      tab_tache_Parfois_value.push(div_contenent.value);
       localStorage.setItem("tab_Parfois",JSON.stringify(tab_tache_Parfois_value));
    }
 } else{
    return;
}
}


// ---------------✅✅✅✅✅✅ task pafois   completed ✅✅✅✅✅✅----------
function Task_completed_SomeTime(){
    let listen =0;
    compt =0;
    let est_ceque_rytblasse_saybe_v_div_user_complet =0;
//  complet = document.getElementById("complete");
    let selection = prompt("les quelles est completé ?");
    let div_contenent = document.getElementById("complete_tache");
    if(selection !== "" && selection !== null){
for(let i = 0 ; i<tab_Parfois.length;i++){
        if(tab_Parfois[i].value === selection){
            compt++;
            break;
        }
    }
     if(compt!== 0){ 
            if(div_contenent.value){
              const newInput =  document.createElement("input");
              newInput.value= localStorage.getItem(selection);
              newInput.name =  localStorage.getItem(selection);
             if(newInput.value ){
//------------------ kan itm chi completer yngl3 mn Parfois w mn LocalStorage ---------
for(let i = 0 ; i<tab_Parfois.length;i++){
            if(tab_Parfois[i].value === selection){
            tab_Parfois[i].value = "";
            tab_Parfois[i].placeholder = "----vide---";
            break;
        }
    }
      without_reload = localStorage.getItem("tab_Parfois");
            let vrai_table1  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                    vrai_table1.splice(j,1,"");
                    break;
                    // TD_length = vrai_table1.length + 1;
                    // TD_length = TD_length -1;
            }
        }
        // console.log(TD_length);
            localStorage.setItem("tab_Parfois",JSON.stringify(vrai_table1));
// --------------------- --------------------------
                for(let t=0;t<tab_Save_Complete.length;t++){
                    if(tab_Save_Complete[t].value === ""){
                        tab_Save_Complete[t].value = newInput.value;
                        let temp = localStorage.getItem("tab_Save_Complete");
                        let vari_tab = JSON.parse(temp);
                        for(let j=0;j<vari_tab.length;j++){
                if(vari_tab[j] === ""){
                    vari_tab[j] = tab_Save_Complete[t].value;
                    localStorage.setItem("tab_Save_Complete",JSON.stringify(vari_tab));
                     listen++;
                    break;
                }
            } 
            est_ceque_rytblasse_saybe_v_div_user_complet++;
                break;
                    }
                }
                // complet.appendChild(newInput);
                if(listen !== 1){
                    if(est_ceque_rytblasse_saybe_v_div_user_complet ===0){
                     tab_Save_Complete.push(newInput);
                      tab_tache_Completed_value.push(newInput.value);
                       let temp = localStorage.getItem("tab_Save_Complete");
                    let vari_tab = JSON.parse(temp);
                    vari_tab.push(newInput.value);
                   localStorage.setItem("tab_Save_Complete",JSON.stringify(vari_tab));
                   complet.appendChild(newInput);
                    }
                    // else{
                    //   complet.appendChild(newInput);
                        // tab_tache_Completed_value.push(newInput.value);
                    //    let temp = localStorage.getItem("tab_Save_Complete");
                    // let vari_tab = JSON.parse(temp);
                    // vari_tab.push(newInput.value);
                //    localStorage.setItem("tab_Save_Complete",JSON.stringify(vari_tab));
                    // }
                }

            }    
    }else{
for(let i = 0 ; i<tab_Parfois.length;i++){
        if(tab_Parfois[i].value === selection){
            tab_Parfois[i].value = "";
            tab_Parfois[i].placeholder = "----vide---";
            break;
        }
    }
     without_reload = localStorage.getItem("tab_Parfois");
            let vrai_table1  = JSON.parse(without_reload);
            // TD_length = vrai_table1.length;
            // console.log(TD_length);
            for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                    vrai_table1.splice(j,1,"");
                    //  TD_length = vrai_table1.length + 1;
                    // TD_length = TD_length +1;
                    break;
            }
            }
            localStorage.setItem("tab_Parfois",JSON.stringify(vrai_table1));
        //  ------ 4li el lvug v5bar parfois kanu ymci e3ud chi 3ad complet  matle v la page w latle localStorag 
        let test_div_complet =0;//mkivni drtu ndur kani n3rv kanu jbr blasse vide wll
        let test = 0 ;///mkivni drtu kani ncontroli 4li yndav el tab_Save_complete v locaLstrorage
        // mkivni drtu Yak kane ntm div complet mavihe blasse vide 
        for(let i=0 ; i<tab_Save_Complete.length;i++) {
            if(tab_Save_Complete[i].value === ""){
                tab_Save_Complete[i].value = localStorage.getItem(selection) ;
                // mkivni drtu ha4e pour tableau eli v locaLstorage yak kanhm i3udu kiv meme taille et meme element b3d reload 
                without_reload = localStorage.getItem("tab_Save_Complete");
            let vrai_table  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table.length;j++){
                if(vrai_table[j] === ""){
                    vrai_table[j] = tab_Save_Complete[i].value;
                    localStorage.setItem("tab_Save_Complete",JSON.stringify(vrai_table));
                    test++;
                    break;
                //   localStorage.setItem("tab_Save_Complete",JSON.stringify(vrai_table));
                //   break;
            }
        }
        if(test !== 1){
            vrai_table.push(tab_Save_Complete[i].value);
                  localStorage.setItem("tab_Save_Complete",JSON.stringify(vrai_table));
                  
        }
        test_div_complet++;
        break;

        }
    }
    if(test_div_complet !== 1){
div_contenent.value = localStorage.getItem(selection) ;
tab_Save_Complete.push( div_contenent);
tab_tache_Completed_value.push(div_contenent.value);
localStorage.setItem("tab_Save_Complete",JSON.stringify(tab_tache_Completed_value));
    }
         
       //knti hun ndeye 
    }
    } else{
     alert(" il faut verifier cette tâche n'existe pas dans la liste des tâches occaisonnelles   ");
    }
}else{
    return;
}
}
// ----------------❌❌❌❌❌❌ Annulé une tâche occaisonnelles  ❌❌❌❌❌❌---------
function cancel_Task_Parfois(){
    let listen =0;
compt =0;
let est_ceque_rytblasse_saybe_v_div_user_Canceled =0;
// let cancel = document.getElementById("canceled");
let selection = prompt("les quelles est annullé ?");
let div_contenent = document.getElementById("canceled_tache");
if(selection !== "" &&  selection !== null){
for(let i = 0 ; i<tab_Parfois.length;i++){
    if(tab_Parfois[i].value === selection){
        compt++;
        break;
    }
}
if(compt!== 0){
        if(div_contenent.value){
        const newInput =  document.createElement("input");
        newInput.value = localStorage.getItem(selection);
        newInput.name =  localStorage.getItem(selection);
        if(newInput.value){
// ------------------ Pour man5li blasse mavihe chi l3le tucreye blasse w vm w7de saybe 
 for(let i = 0 ; i<tab_Parfois.length;i++){
            if(tab_Parfois[i].value === selection){
            tab_Parfois[i].value = "";
            tab_Parfois[i].placeholder = "----vide---";
            break;
        }
}
// yak n3dl 4li v localStorage w 4li ira3ih vih user wa7d yak i3ud taille w7d 3nd reload d'une page 
without_reload = localStorage.getItem("tab_Parfois");
            let vrai_table1  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                    vrai_table1.splice(j,1,"");
                    break;
        }
         }
        // console.log(TD_length);
            localStorage.setItem("tab_Parfois",JSON.stringify(vrai_table1));
// ---------------------------------------/////
         for(let t=0;t<tab_Canseled.length;t++){
                    if(tab_Canseled[t].value === ""){
                        tab_Canseled[t].value = newInput.value;
                        let temp = localStorage.getItem("tab_Canseled");
                        let vari_tab = JSON.parse(temp);
                        for(let j=0;j<vari_tab.length;j++){
                if(vari_tab[j] === ""){
                    vari_tab[j] = tab_Canseled[t].value;
                    localStorage.setItem("tab_Canseled",JSON.stringify(vari_tab));
                     listen++;
                    break;
                }
            } 
            est_ceque_rytblasse_saybe_v_div_user_Canceled++;
                break;
                    }
                }
                // complet.appendChild(newInput);
                if(listen !== 1){
                    if(est_ceque_rytblasse_saybe_v_div_user_Canceled ===0){
                     tab_Canseled.push(newInput);
                      tab_tache_Canceled_value.push(newInput.value);
                       let temp = localStorage.getItem("tab_Canseled");
                    let vari_tab = JSON.parse(temp);
                    vari_tab.push(newInput.value);
                   localStorage.setItem("tab_Canseled",JSON.stringify(vari_tab));
                   cancel.appendChild(newInput);
                    }
                    // else{
                    //   complet.appendChild(newInput);
                        // tab_tache_Completed_value.push(newInput.value);
                    //    let temp = localStorage.getItem("tab_Save_Complete");
                    // let vari_tab = JSON.parse(temp);
                    // vari_tab.push(newInput.value);
                //    localStorage.setItem("tab_Save_Complete",JSON.stringify(vari_tab));
                    // }
                }

            }    

/*
             cancel.appendChild(newInput);
             tab_Canseled.push(newInput);
             tab_canceled_SomeTime.push(newInput.value);
             tab_tache_Canceled_value.push(newInput.value);
             let temp = localStorage.getItem("tab_Canseled");
             let vari_tab = JSON.parse(temp);
             vari_tab.push(newInput.value);
             localStorage.setItem("tab_Canseled",JSON.stringify(vari_tab));
            }
             */
       
}else{
    //----------------- Ela pour garder bn mat3ud vm blasse mustye w hiye mavihe chi 
for(let i = 0 ; i<tab_Parfois.length;i++){
        if(tab_Parfois[i].value === selection){
            tab_Parfois[i].value = "";
            tab_Parfois[i].placeholder = "----vide---";
            break;
        }
    }
     without_reload = localStorage.getItem("tab_Parfois");
            let vrai_table1  = JSON.parse(without_reload);
            // TD_length = vrai_table1.length;
            // console.log(TD_length);
            for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                    vrai_table1.splice(j,1,"");
                    //  TD_length = vrai_table1.length + 1;
                    // TD_length = TD_length +1;
                    break;
            }
            }
            localStorage.setItem("tab_Parfois",JSON.stringify(vrai_table1));
    // --------------------- ------ 4li el lvug v5bar parfois kanu ymci e3ud chi 3ad complet  matle v la page w latle localStorag 
        let test_div_canceled =0;//mkivni drtu ndur kani n3rv kanu jbr blasse vide wll
        let test = 0 ;///mkivni drtu kani ncontroli 4li yndav el tab_Save_complete v locaLstrorage
        // mkivni drtu Yak kane ntm div complet mavihe blasse vide 
        for(let i=0 ; i<tab_Canseled.length;i++) {
            if(tab_Canseled[i].value === ""){
                tab_Canseled[i].value = localStorage.getItem(selection) ;
                // mkivni drtu ha4e pour tableau eli v locaLstorage yak kanhm i3udu kiv meme taille et meme element b3d reload 
                without_reload = localStorage.getItem("tab_Canseled");
            let vrai_table  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table.length;j++){
                if(vrai_table[j] === ""){
                    vrai_table[j] = tab_Canseled[i].value;
                    localStorage.setItem("tab_Canseled",JSON.stringify(vrai_table));
                    test++;
                    break;
                //   localStorage.setItem("tab_Save_Complete",JSON.stringify(vrai_table));
                //   break;
            }
        }
        if(test !== 1){
            vrai_table.push(tab_Canseled[i].value);
                  localStorage.setItem("tab_Canseled",JSON.stringify(vrai_table));
                  
        }
        test_div_canceled++;
        break;

        }
    }
    if(test_div_canceled !== 1){
div_contenent.value = localStorage.getItem(selection) ;
tab_Canseled.push( div_contenent);
tab_tache_Canceled_value .push(div_contenent.value);
localStorage.setItem("tab_Canseled",JSON.stringify(tab_tache_Canceled_value ));
    }
   /* 
        div_contenent.value = localStorage.getItem(selection) ;
        tab_Canseled.push(div_contenent );
        tab_canceled_SomeTime.push(selection);
        tab_tache_Canceled_value.push(div_contenent.value );
        localStorage.setItem("tab_Canseled",JSON.stringify(tab_tache_Canceled_value));
       for(let i = 0 ; i<tab_Parfois.length;i++){
        if(tab_Parfois[i].value === selection){
            tab_Parfois[i].value = "";
            tab_Parfois[i].placeholder = "----vide---";
            break;
        }
    }
    without_reload = localStorage.getItem("tab_Parfois");
            let vrai_table1  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table1.length;j++){
                if(vrai_table1[j] === selection){
                    vrai_table1.splice(j,1,"");
                    break;
                    // TD_length = vrai_table1.length + 1;
                    // TD_length = TD_length -1;
            }
        }
        // console.log(TD_length);
            localStorage.setItem("tab_Parfois",JSON.stringify(vrai_table1));
*/
}
}else{
alert(" il faut verifier cette tâche n'existe pas dans la liste des tâches   occaisonnelles "); 
}
}else{
return;
}
}
// --------------- 🗑️🗑️🗑️🗑️ supprimer une tache complet de la liste complete ---------------
function remove_Frome_Mypage(){
    let controle =0 ; //yak n3rv kanu jbr ga3 chi ym7ih wll 
    let verification = confirm("est tu sur ? ,cet tâche va disparit completement de votre tâches stockes");
    if(verification){
let selection = prompt("les quelles est supprimé ? ");
if(selection !== "" && selection !== null){
for(let i=0 ; i< tab_Save_Complete.length;i++){
    if(tab_Save_Complete[i].value === selection){
        tab_Save_Complete[i].value= "";
        tab_Save_Complete[i].placeholder = "----vide---";
        let temp = localStorage.getItem("tab_Save_Complete");
        let vari_tab = JSON.parse(temp);
        for(let j=0;j<vari_tab.length;j++){
                if(vari_tab[j] === selection){
                    vari_tab.splice(j,1,"");
                    break;
                    // TD_length = vrai_table1.length + 1;
                    // TD_length = TD_length -1;
            }
        }
         localStorage.setItem("tab_Save_Complete",JSON.stringify(vari_tab));
        localStorage.removeItem(selection);
        return;

    }
controle++;
}
}else{
    return;
}
}else{
return;
}
if(tab_Save_Complete.length === 0){
alert(" il n'existe pas des taches completés pour les supprimer  ");
}
if(controle === tab_Save_Complete.length){
    alert("il faut verifié , votre tâche  peut être n'était pas  completé");
}
}
// ------------------🚮🚮🚮🚮🚮🚮 supprimer une tache de la lsite de suppression --------------
function remove_From_Cansel_part(){
    let controle =0 ;
    let verification = confirm(" est tu sur ? , cet tâche va disparit completement de votre tâches stockes");
    if(verification){
        let selection = prompt("les quelles est supprimé ? ");
        if(selection !== "" && selection !== null){
         for(let i=0 ; i< tab_Canseled.length;i++){
            if(tab_Canseled[i].value === selection){
           tab_Canseled[i].value= "";
           tab_Canseled[i].placeholder = "----vide---";
           let temp = localStorage.getItem("tab_Canseled");
        let vari_tab = JSON.parse(temp);
        for(let j=0;j<vari_tab.length;j++){
                if(vari_tab[j] === selection){
                    vari_tab.splice(j,1,"");
                    break;
                    // TD_length = vrai_table1.length + 1;
                    // TD_length = TD_length -1;
            }
        }
         localStorage.setItem("tab_Canseled",JSON.stringify(vari_tab));
          localStorage.removeItem(selection);

            return;
    }
    controle++;
    }
}else{
    return;
}
}else{
return;
}
if(tab_Canseled.length === 0 ){
    alert(" il n'existe pas des taches annulées pour les supprimer  ");
}
if(controle === tab_Canseled.length){
    alert("il faut verifié , votre tâche  peut être n'était pas  annulé");
}
}
// -----------------🔄️🔄️🔄️🔄️🔄️🔄️ Restauration apres l'annulation (chi vt annilytu w 6re 3liye 2ni lahi nred vih )-----------------
function Restauration_Form_Canceled(){
    if(tab_Canseled.length === 0){
        alert("il n'existe pas des taches pour la restaurer ");
        return;
    }
    let fix;
    let compteur_tab_tach_Today =0;// taillehm mahu tjs mtgad so labde ncontrolih b4i6ri9e
    let compteur_tab_Canceled =0;// 4e li v cancel mahu tjs mtgad m3e 4eli v tab_tach_today wll tommorrow ... car hume icancelu vih camlin
    let controle_the_Word_Restaure =0;
    let compteur_tab_tach_Tomorrow = 0;
    let compteur_tab_tach_A7D =0;
    let compteur_tab_tach_Parfois = 0;
 let selection = prompt("les quelles sera restauré? ");

 
 if(selection === "" || selection === null){
    return;
 }else if(selection !== "" && selection !== null){
 let direction = prompt("Où  il doit être placé");
if(direction !== ""  && direction !== null){
   switch(direction){
    case ("Ce jour") :
        for(let i=0 ;i<tab_Canseled.length;i++){ 
            if(tab_Canseled[i].value === selection){
                for(let k=0 ;k<tab_tache_Today.length;k++){
                if(tab_tache_Today[k].value === ""){
                tab_tache_Today[k].value = selection ;
                 without_reload = localStorage.getItem("tab_tache_Today");
            let vrai_table  = JSON.parse(without_reload);
            for(let j=0;j<vrai_table.length;j++){
                if(vrai_table[j] === ""){
                    vrai_table[j] = tab_tache_Today[k].value;
                    localStorage.setItem("tab_tache_Today",JSON.stringify(vrai_table));
                    break;
                }
            }
            break;
            }
            compteur_tab_tach_Today++;
           }
           tab_Canseled[i].value = "";
                tab_Canseled[i].placeholder = "----vide----";
                let temp = localStorage.getItem("tab_Canseled");
                let vari_tab = JSON.parse(temp);
                vari_tab[i] = tab_Canseled[i].value;
                localStorage.setItem("tab_Canseled",JSON.stringify(vari_tab));
                break;
                }
                controle_the_Word_Restaure++;
                }

           if(compteur_tab_tach_Today === tab_tache_Today.length) {
            const restaur_Input = document.createElement("input");
            restaur_Input.value = selection;
            div1.appendChild( restaur_Input);
            tab_tache_Today.push(restaur_Input);
            without_reload = localStorage.getItem("tab_tache_Today");
            let vrai_table  = JSON.parse(without_reload);
            vrai_table.push(restaur_Input.value);
            localStorage.setItem("tab_tache_Today",JSON.stringify(vrai_table));
           }
            if(controle_the_Word_Restaure++ === tab_Canseled.length){
                    alert("cet tache n'existe plus ");
                    
                }
                return
        /*     
        */

    case ("Demain") : 
        for(let i=0 ;i<tab_Canseled.length;i++){
            if(tab_Canseled[i].value === selection){
                for(let j=0 ;j<tab_tache_Tomorrow.length;j++){
                    if(tab_tache_Tomorrow[j].value === ""){
                        tab_tache_Tomorrow[j].value = selection;
                        without_reload = localStorage.getItem("tab_tache_Tomorrow");
                       let vrai_table  = JSON.parse(without_reload);
                       for(let k=0;k<vrai_table.length;k++){
                        if(vrai_table[k] === ""){
                    vrai_table[k] = tab_tache_Tomorrow[j].value;
                    localStorage.setItem("tab_tache_Tomorrow",JSON.stringify(vrai_table));
                    break;
                }
                       }
                       break;
                    }
                    compteur_tab_tach_Tomorrow++;
                }
                

                    tab_Canseled[i].value = "";
                    tab_Canseled[i].placeholder = "----vide----";
                    let temp = localStorage.getItem("tab_Canseled");
                let vari_tab = JSON.parse(temp);
                vari_tab[i] = tab_Canseled[i].value;
                localStorage.setItem("tab_Canseled",JSON.stringify(vari_tab));
                       break;
                    }
                    controle_the_Word_Restaure++;
                }
                if(compteur_tab_tach_Tomorrow === tab_tache_Tomorrow.length){
                    const restaur_Input = document.createElement("input");
                    restaur_Input.value = selection;
                     div2.appendChild(restaur_Input);
                     tab_tache_Tomorrow.push(restaur_Input);
                     without_reload = localStorage.getItem("tab_tache_Tomorrow");
            let vrai_table  = JSON.parse(without_reload);
            vrai_table.push(restaur_Input.value);
            localStorage.setItem("tab_tache_Tomorrow",JSON.stringify(vrai_table));
                }
                if(controle_the_Word_Restaure++ === tab_Canseled.length){
                    alert("cet tache n'existe plus ");
                }
                return
                /**/
    

    case ("Aprés 7 Jours") :
        for(let i= 0 ; i < tab_Canseled.length;i++){
            if(tab_Canseled[i].value === selection){
             for(let j=0;j<tab_tache_7D.length;j++){
                if(tab_tache_7D[j].value === ""){
               tab_tache_7D[j].value = selection;
               without_reload = localStorage.getItem("tab_tache_7D");
                       let vrai_table  = JSON.parse(without_reload);
                       for(let k=0;k<vrai_table.length;k++){
                        if(vrai_table[k] === ""){
                    vrai_table[k] = tab_tache_7D[j].value;
                    localStorage.setItem("tab_tache_7D",JSON.stringify(vrai_table));
                    break;
               /*
                tab_Canseled[j].value = "";
                tab_Canseled[i].placeholder = "----vide----";
                return;
                */
             }
            }
                break;
            }
            compteur_tab_tach_A7D++;
        }
         tab_Canseled[i].value = "";
                tab_Canseled[i].placeholder = "----vide----";
                let temp = localStorage.getItem("tab_Canseled");
                let vari_tab = JSON.parse(temp);
                vari_tab[i] = tab_Canseled[i].value;
                localStorage.setItem("tab_Canseled",JSON.stringify(vari_tab));
                       break;
                    }
                    controle_the_Word_Restaure++;
                }
                if(compteur_tab_tach_A7D === tab_tache_7D.length){
                    const restaur_Input = document.createElement("input");
                    restaur_Input.value = selection;
                     div3.appendChild(restaur_Input);
                     tab_tache_7D.push(restaur_Input);
                     without_reload = localStorage.getItem("tab_tache_7D");
            let vrai_table  = JSON.parse(without_reload);
            vrai_table.push(restaur_Input.value);
            localStorage.setItem("tab_tache_7D",JSON.stringify(vrai_table));
                }
               if(controle_the_Word_Restaure++ === tab_Canseled.length){
                    alert("cet tache n'existe plus ");
                }
                return 

        /*
*/

        
    case "ParFois" :
        for(let i=0 ;i<tab_Canseled.length;i++){
            if(tab_Canseled[i].value === selection){
            for(let j=0;j<tab_Parfois.length;j++){
                if(tab_Parfois[j].value === ""){
                tab_Parfois[j].value = selection;
without_reload = localStorage.getItem("tab_Parfois");
                       let vrai_table  = JSON.parse(without_reload);
                       for(let k=0;k<vrai_table.length;k++){
                        if(vrai_table[k] === ""){
                    vrai_table[k] = tab_Parfois[j].value;
                    localStorage.setItem("tab_Parfois",JSON.stringify(vrai_table));
                    break;
              }

            }
            break;
            }
            compteur_tab_tach_Parfois++;
        }
        tab_Canseled[i].value = "";
                tab_Canseled[i].placeholder = "----vide----";
                let temp = localStorage.getItem("tab_Canseled");
                let vari_tab = JSON.parse(temp);
                vari_tab[i] = tab_Canseled[i].value;
                localStorage.setItem("tab_Canseled",JSON.stringify(vari_tab));
                       break;
                    }
                    controle_the_Word_Restaure++;
                }
                if(compteur_tab_tach_Parfois === tab_Parfois.length){
                    const restaur_Input = document.createElement("input");
                    restaur_Input.value = selection;
                    div4.appendChild(restaur_Input);
                     tab_Parfois.push(restaur_Input);
                     without_reload = localStorage.getItem("tab_Parfois");
                   let vrai_table  = JSON.parse(without_reload);
                   vrai_table.push(restaur_Input.value);
                   localStorage.setItem("tab_Parfois",JSON.stringify(vrai_table));
                  }
                  if(controle_the_Word_Restaure++ === tab_Canseled.length){
                    alert("cet tache n'existe plus ");
                }
                return 

    default:
        alert(" Sensitive Case il faut respecter l'ecriture de l'emplacement de votre taches ou il n'existe pas des taches pour l'annuler  ");
        return;
   }
}else{
    return;
}
}
}
// ------------- 📈📈📈📈📈📈FILTRAGE DANS LES DIVES de TOUT --------
function Filtrer_TOUT(){
    let temp ;
    let vari_tab;
    let div_Cible = document.getElementById("ALL");
    temp = localStorage.getItem("tab_tache_Today");
    vari_tab = JSON.parse(temp);
    if(temp){
    // if(vari_tab.length !== 0){
    for(let i=0;i<vari_tab.length;i++){
        if( vari_tab[i] !== ""){
            const new_input = document.createElement("input");
            new_input.value = vari_tab[i];
            div_Cible.appendChild(new_input);
        }
    }
    }
// }
    temp =  localStorage.getItem("tab_tache_Tomorrow");
    vari_tab = JSON.parse(temp);
    if(temp){
    for(let i=0;i<vari_tab.length;i++){
        // if(vari_tab.length !== 0){
        if( vari_tab[i] !== ""){
            const new_input = document.createElement("input");
            new_input.value = vari_tab[i];
            div_Cible.appendChild(new_input);
        }
    // }
}
    }

    temp =  localStorage.getItem("tab_tache_7D");
    vari_tab = JSON.parse(temp);
    if(temp){
    for(let i=0;i<vari_tab.length;i++){
        if( vari_tab[i] !== ""){
            const new_input = document.createElement("input");
            new_input.value = vari_tab[i];
            div_Cible.appendChild(new_input);
        }
}
    
    }
    temp =  localStorage.getItem("tab_Parfois");
    if(temp){
    vari_tab = JSON.parse(temp);
    for(let i=0;i<vari_tab.length;i++){
        if( vari_tab[i] !== ""){
            const new_input = document.createElement("input");
            new_input.value = vari_tab[i];
            div_Cible.appendChild(new_input);
        }

}
    }
    temp =  localStorage.getItem("tab_Save_Complete");
    vari_tab = JSON.parse(temp);
if(temp){
    for(let i=0;i<vari_tab.length;i++){
        if( vari_tab[i] !== ""){
            const new_input = document.createElement("input");
            new_input.value = vari_tab[i];
            div_Cible.appendChild(new_input);
        }
    }
}
    temp =  localStorage.getItem("tab_Canseled");
    vari_tab = JSON.parse(temp);
    if(temp){
    for(let i=0;i<vari_tab.length;i++){
        if( vari_tab[i] !== ""){
            const new_input = document.createElement("input");
            new_input.value = vari_tab[i];
            div_Cible.appendChild(new_input);
        }
    }
   
}


    
}
// ------------------ 📈📈📈📈📈 FILTRAGE COMPLET -------------//
function Filtrer_Complet(){
    let intermedium ;
    let new_tab;
    let div_Cible = document.getElementById("Completé");
    intermedium = localStorage.getItem("tab_Save_Complete");
    new_tab = JSON.parse(intermedium);
    if(intermedium){
    for(let j=0; j<new_tab.length;j++){
        if(new_tab[j] !== ""){
            const new_input = document.createElement("input");
            new_input.value = new_tab[j];
            div_Cible.appendChild(new_input);
        }
    }
        }
}
function Filtrer_Canceled(){
    let intermedium ;
    let new_tab;
    let div_Cible = document.getElementById("Anuulé");
     intermedium = localStorage.getItem("tab_Canseled");
    new_tab = JSON.parse(intermedium);
    if(intermedium){
    for(let j=0; j<new_tab.length;j++){
        if(new_tab[j] !== ""){
            const new_input = document.createElement("input");
            new_input.value = new_tab[j];
            div_Cible.appendChild(new_input);
        }
    }
        }

}


