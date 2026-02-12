function letrehoz() {
    let db = parseInt(document.getElementById("elemek_szam").value);
    //Lépések, amit követhet:
    //Az üres DIV megkeresése. Ebbe tesszük majd a listát
    let div = document.getElementById("DIV_generalt_lista");

    //Az <ol> elem (node) létrehozása
     let ol = document.createElement("ol");
    //Behelyezés a DIV-be
    //Jöhetnek az <li> elemek
    //Hány elem van? Olvassuk ki!
    //Egy listaelem létrehozása, utána az <ol> gyermekeként felvétel
        for (let x = 1; x <= db; x++) {
        let li = document.createElement("li");
        let tarolo = document.createElement("div");
        tarolo.className = "container";
        li.appendChild(tarolo);
        ol.appendChild(li);
        }
    div.appendChild(ol);
}


function szinez() {
    //nth-child() - hoz szükséges értékek beszerzése
    let n = parseInt(document.getElementById("nth_n").value);
    let first = parseInt(document.getElementById("nth_first").value);
    let hatterSzin = document.getElementById("szinek_listaja").value;
    let div = document.getElementById("DIV_generalt_lista");
    let listak = div.getElementsByTagName("ol");
    
    //Lekérjük azokn az <li> elemeknek a kollekcióját, amelyekre igaz a szelektor
    //Végigmegyünk minden elemen és a listában megadott színűre állítjuk a backgroundColor-t
    for (let k = 0; k < listak.length; k++) {
        let ol = listak[k];
        let item = ol.getElementsByTagName("li");

        for (let i = 0; i < item.length; i++) {
            let index = i + 1;
            

            if (index >= first && (index - first) % n === 0) {
                item[i].style.backgroundColor = hatterSzin;
            }
        }
    }
}




function szelektorParamterValtozas(kuldo, mi_valtozott) {
    document.getElementById(mi_valtozott).innerHTML = kuldo.value;
}

function szinekTorles() {
    let osszes_li_elem = document.getElementsByTagName("li");

    for (let index = 0; index < osszes_li_elem.length; index++) {
        osszes_li_elem[index].style.backgroundColor = "";
    }
}
