document.addEventListener("DOMContentLoaded", function(event) 
{
	document.querySelector('#btn_b2d').addEventListener('click',convert2to10);
	document.querySelector('#btn_d2b').addEventListener('click',convert10to2);
	document.querySelector('#btn_b2h').addEventListener('click',convert2to16);
	document.querySelector('#btn_h2b').addEventListener('click',convert16to2);
});

function convert2to10(){
    // valider input
    let n2Str = document.querySelector('#inp_b2d').value.trim();
    let n2Arr = str2arrBinary(n2Str);
    if(!n2Arr){
        alert("ce n'est pas un nombre binaire valide");
        document.querySelector('#inp_b2d').value = '';
        return;

    }
    n2Arr.reverse();

    // créer table
    let tbl = document.createElement('table');
    tbl.classList.add('table_bin');
    let tr1 = document.createElement('tr');
    let tr2 = document.createElement('tr');
    let tr3 = document.createElement('tr');
    for(let i=n2Arr.length-1;i>=0;i--){
        let td1 = createTDwithHTML(`2<sup>${i}</sup>`);
        if(n2Arr[i]){
            td1.classList.add('td_1');
        }
        tr1.appendChild(td1);
        
        let td2 = createTDwithHTML(`${2**i}`);
        if(n2Arr[i]){
            td2.classList.add('td_1');
        }
        tr2.appendChild(td2);
        
        let td3 = createTDwithHTML(n2Arr[i]+'');
        if(n2Arr[i]){
            td3.classList.add('td_1');
        }
        tr3.appendChild(td3);
    }
    tbl.appendChild(tr1);
    tbl.appendChild(tr2);
    tbl.appendChild(tr3);
    document.querySelector('#div_b2d_table').innerHTML = '';
    document.querySelector('#div_b2d_table').appendChild(tbl);

    // créer calcul
    let somme = 0;
    let somme_str = '';
    let sep = '';
    for(let i=n2Arr.length-1;i>=0;i--){
        if(n2Arr[i]==1){
            somme_str+= sep + 2**i;
            somme += 2**i;
            sep = '+';
        }
    }
    somme_str += '= <span class="resultat">'+somme+'</span>';
    document.querySelector('#div_b2d_computation').innerHTML = somme_str;
}

function convert10to2(){
    // récupérer input
    let n10 = parseInt(document.querySelector('#inp_d2b').value);

    // valider input
    if(n10<0){
        alert("ce n'est pas un nombre positif");
        document.querySelector('#inp_d2b').value = '';
        return;
    }

    // afficher sous-titres
    document.querySelectorAll('.d2b_h2').forEach(e=>{e.style.display='block';});

    /* *****************
     méthode 1 ("bricolage")
    ***************** */

    // décomposition (table avec les décompositions successives)
    let pow2arr = []; // liste des puissances de 2
    let currentValue = n10; // reste courant
    let ln2 = Math.log(2);
    let tbl = document.createElement('table');
    tbl.classList.add('table_decomp_l');
    let firstRow = true;
    while (currentValue > 0){
        let currentMaxPow = Math.floor(Math.log(currentValue)/ln2);
        pow2arr.push(currentMaxPow);
        currentValue -= 2**currentMaxPow;

        if(currentValue == 0){
            break;
        }

        // décomposition actuelle
        let currentSumStr = ''; // somme courante
        let sep = '';
        for(let i=0;i<pow2arr.length;i++){
            currentSumStr += sep + 2**pow2arr[i];
            sep = '+';
        }
        currentSumStr += sep+currentValue;
        let td3 = createTDwithHTML(currentSumStr);

        let tr = document.createElement('tr');

        if(firstRow){
            let td1 = createTDwithHTML(n10+'');
            tr.appendChild(td1);
            firstRow = false;
        }
        else{
            tr.appendChild(createTDwithHTML());
        }
        let td2 = createTDwithHTML('=');
        tr.appendChild(td2);
        tr.appendChild(td3);
        tbl.appendChild(tr);

    }
    document.querySelector('#div_d2b_1_computation').innerHTML = '';
    document.querySelector('#div_d2b_1_computation').appendChild(tbl);

    // table avec lées puissances de 2
    let tbl2 = document.createElement('table');
    tbl2.classList.add('table_bin');
    let tr1 = document.createElement('tr');
    let tr2 = document.createElement('tr');
    let tr3 = document.createElement('tr');
    let maxPow = Math.max(...pow2arr);
    let n2str = '';
    for(let p=maxPow;p>=0;p--){
        let powInN10 = pow2arr.includes(p); // vrai si p présent dans décomposition de n10
        let td1 = createTDwithHTML(`2<sup>${p}</sup>`);
        if(powInN10){
            td1.classList.add('td_1');
        }
        tr1.appendChild(td1);
        
        let td2 = createTDwithHTML(`${2**p}`);
        if(powInN10){
            td2.classList.add('td_1');
        }
        tr2.appendChild(td2);
        
        let td3;
        if(powInN10){
            td3 = createTDwithHTML('1');
            td3.classList.add('td_1');
        }
        else{
            td3 = createTDwithHTML('0');
        }
        tr3.appendChild(td3);

        // créer str
        if(powInN10){
            n2str += '1';
        }
        else{
            n2str += '0';
        }
    }
    tbl2.appendChild(tr1);
    tbl2.appendChild(tr2);
    tbl2.appendChild(tr3);

    document.querySelector('#div_d2b_1_table').innerHTML = '';
    document.querySelector('#div_d2b_1_table').appendChild(tbl2);

    // resultat
    document.querySelector('#div_d2b_1_resultat').innerHTML = '<span class="resultat">'+n2str+'</span>';

    /* *****************
     méthode 2 ("algorithme")
    ***************** */
    let tbl3 = document.createElement('table');
    tbl3.classList.add('table_decomp_r');

    let currentQuotient = n10;
    let n2ArrRev = [];
    
    while(currentQuotient>1){
        let tr = document.createElement('tr');

        let td1 = createTDwithHTML(currentQuotient+'');
        let td2 = createTDwithHTML('=');

        let remainder = currentQuotient%2;
        n2ArrRev.push(remainder);

        currentQuotient = (currentQuotient-remainder)/2;


        let td3 = createTDwithHTML(currentQuotient+'');
        let td4 = createTDwithHTML('*2+');
        let td5 = createTDwithHTML(remainder+'');

        tr.appendChild(td1);
        tr.appendChild(td2);
        tr.appendChild(td3);
        tr.appendChild(td4);
        tr.appendChild(td5);

        tbl3.appendChild(tr);
    }
    // derniére ligne
    let tr = document.createElement('tr');
    let td1 = createTDwithHTML('1');
    let td2 = createTDwithHTML('=');
    let td3 = createTDwithHTML('');
    let td4 = createTDwithHTML('');
    let td5 = createTDwithHTML('1');

    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);
    tr.appendChild(td4);
    tr.appendChild(td5);

    tbl3.appendChild(tr);

    n2ArrRev.push(1);

    document.querySelector('#div_d2b_2_table').innerHTML = '';
    document.querySelector('#div_d2b_2_table').appendChild(tbl3);

    // écrire résultat
    let n2str2 = n2ArrRev.reverse().join('');

    document.querySelector('#div_d2b_2_resultat').innerHTML = 'La dernière colonne lue de bas en haut donne<br><br><span class="resultat">'+n2str2+'</span>';

}

function convert2to16(){
    // valider input
    let n2Str = document.querySelector('#inp_b2h').value.trim();
    let n2Arr = str2arrBinary(n2Str);
    if(!n2Arr){
        alert("ce n'est pas un nombre binaire valide");
        document.querySelector('#inp_b2d').value = '';
        return;

    }

    // 0-pad
    while(n2Arr.length%4!=0){
        n2Arr.unshift(0);
    }

    // convertir
    let n16Str = '';
    let tbl = document.createElement('table');
    tbl.classList.add('table_binhex');
    let tr1 = document.createElement('tr');
    let tr2 = document.createElement('tr');
    for(let i=0;i<n2Arr.length;i+=4){
        let htmlBin = '';
        if( (i==0) && n2Arr[i]==0){
            // span pour mettre en évidence le padding
            htmlBin = '<span class="zeroPadding">';
            let j=i;
            while(n2Arr[j]==0){
                htmlBin+='0';
                j++;
            }
            htmlBin+='</span>';
            for(let k=j;j<4;j++){
                htmlBin+=n2Arr[k]+'';
            }
        }
        else{
            htmlBin=''+n2Arr[i]+n2Arr[i+1]+n2Arr[i+2]+n2Arr[i+3];
        }
        let td1 = createTDwithHTML(htmlBin);

        // nombre hexa
        let n16 = (n2Arr[i]*8+n2Arr[i+1]*4+n2Arr[i+2]*2+n2Arr[i+3]).toString(16).toUpperCase();
        let td2 = createTDwithHTML(''+n16);
        n16Str += n16;
        
        tr1.appendChild(td1);
        tr2.appendChild(td2);
    }
    tbl.appendChild(tr1);
    tbl.appendChild(tr2);

    document.querySelector('#div_b2h_table').innerHTML = '';
    document.querySelector('#div_b2h_table').appendChild(tbl);
    document.querySelector('#div_b2h_resultat').innerHTML = '<span class="resultat">'+n16Str+'</span>';
}

function convert16to2(){
    // valider input
    let n16Str = document.querySelector('#inp_h2b').value.trim();
    let n16Arr = str2arrHex(n16Str);
    if(!n16Arr){
        alert("ce n'est pas un nombre hexadécimal valide");
        document.querySelector('#inp_h2b').value = '';
        return;
    }

    // convertir
    let n2Str = ''; // nombre binaire
    let tbl = document.createElement('table');
    tbl.classList.add('table_binhex');
    let tr1 = document.createElement('tr');
    let tr2 = document.createElement('tr');
    for(let i=0;i<n16Arr.length;i++){

        let currentNBin = parseInt(n16Arr[i],16).toString(2); // i-ème chiffre en binaire

        // 0-pad
        while(currentNBin.length<4){
            currentNBin = '0'+currentNBin;
        }
        n2Str += currentNBin;

        // nombre hexa
        let td1 = createTDwithHTML(n16Arr[i].toUpperCase());

        // nombre binaire
        let htmlBin = '';
        if( (i==0) && currentNBin[0]=='0'){
            // span pour mettre en évidence le padding
            htmlBin = '<span class="zeroPadding">';
            let j=i;
            while(currentNBin[j]==0){
                htmlBin+='0';
                j++;
            }
            htmlBin+='</span>';
            for(let k=j;j<4;j++){
                htmlBin+=currentNBin[k];
            }
        }
        else{
            htmlBin = currentNBin;
        }
        let td2 = createTDwithHTML(htmlBin);
        
        tr1.appendChild(td1);
        tr2.appendChild(td2);
    }
    tbl.appendChild(tr1);
    tbl.appendChild(tr2);

    // enlever 0-padding dans réponse finale
    while(n2Str[0]=='0'){
        n2Str = n2Str.substring(1);
    }

    document.querySelector('#div_h2b_table').innerHTML = '';
    document.querySelector('#div_h2b_table').appendChild(tbl);
    document.querySelector('#div_h2b_resultat').innerHTML = '<span class="resultat">'+n2Str+'</span>';



}

/* **************
utilitaires
************** */

function createTDwithHTML(htmlIn){
    htmlIn = htmlIn || '';

    let td = document.createElement('td');
    td.innerHTML = htmlIn;

    return td;
}

function str2arrBinary(txtIn){
    // convertit une chaîne de caractères en array de 1 et 0
    // renvoie false si la chaîne contient autre chose que des 0 et des 1

    let validNumber = true;
    let arr = [];
    for(let i=0;i<txtIn.length;i++){
        let c=txtIn[i];
        if((c=='1') || (c=='0')){
            arr.push(parseInt(c));
        }
        else{
            validNumber = false;
        }
    }

    if(!validNumber){
        return false;
    }

    return arr;
}

function str2arrHex(txtIn){
    // convertit une chaîne de caractères en array de caractères hexadécimaux
    // renvoie false si la chaîne contient autre chose que des chiffres hexadécimaux

    let validNumber = true;
    let arr = [];
    for(let i=0;i<txtIn.length;i++){
        let c=txtIn[i];
        if('0123456789abcdefABCDEF'.includes(c)){
            arr.push(c);
        }
        else{
            validNumber = false;
        }
    }

    if(!validNumber){
        return false;
    }

    return arr;
}
