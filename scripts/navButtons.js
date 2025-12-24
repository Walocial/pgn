
let toggleTier = (thisButton, thisTier, tier1, tier2, tier3) => {

    document.querySelectorAll(thisTier).forEach((el) => {
        el.classList.remove('hidden');      
    });
    document.querySelectorAll(tier1).forEach((el) => {
        el.classList.add('hidden');     
    });
    document.querySelectorAll(tier2).forEach((el) => {
        el.classList.add('hidden');     
    });
    document.querySelectorAll(tier3).forEach((el) => {
        el.classList.add('hidden');     
    });
    document.querySelectorAll('.selected').forEach((el) => {
        el.classList.remove('selected');      
    });
    document.getElementById(thisButton).classList.add('selected');
    localStorage.setItem(thisTier, "true")
    localStorage.setItem("allButton", null)
    localStorage.setItem(tier1, null)
    localStorage.setItem(tier2, null)
    localStorage.setItem(tier3, null)
    console.log(thisTier + ' ' + localStorage.getItem(thisTier))
    location.reload();
}

function allButton() {
    document.querySelectorAll('.listChild').forEach((el) => {
            el.classList.remove('hidden');
    });
    document.querySelectorAll('.selected').forEach((el) => {
        el.classList.remove('selected');      
    });
    document.getElementById('allButton').classList.add('selected');
    localStorage.setItem("allbutton", "true")
    localStorage.setItem(".mystic", null)
    localStorage.setItem(".dreadful", null)
    localStorage.setItem(".zenith", null)
    localStorage.setItem(".venerated", null)
}


//-------------Load Localstorage for Mystic -------------//
if (localStorage.getItem('.mystic') === "true") {
    document.querySelectorAll('.mystic').forEach((el) => {
        el.classList.remove('hidden');      
    });
    document.querySelectorAll('.dreadful').forEach((el) => {
        el.classList.add('hidden');     
    });
    document.querySelectorAll('.zenith').forEach((el) => {
        el.classList.add('hidden');     
    });
    document.querySelectorAll('.venerated').forEach((el) => {
        el.classList.add('hidden');     
    });
    document.querySelectorAll('.selected').forEach((el) => {
        el.classList.remove('selected');      
    });
    document.getElementById('mysticButton').classList.add('selected');
}

//-------------Load Localstorage for Dreadful -------------//
if (localStorage.getItem('.dreadful') === "true") {
    document.querySelectorAll('.dreadful').forEach((el) => {
        el.classList.remove('hidden');      
    });
    document.querySelectorAll('.mystic').forEach((el) => {
        el.classList.add('hidden');     
    });
    document.querySelectorAll('.zenith').forEach((el) => {
        el.classList.add('hidden');     
    });
    document.querySelectorAll('.venerated').forEach((el) => {
        el.classList.add('hidden');     
    });
    document.querySelectorAll('.selected').forEach((el) => {
        el.classList.remove('selected');      
    });
    document.getElementById('dreadfulButton').classList.add('selected');
}

//-------------Load Localstorage for Zenith -------------//
if (localStorage.getItem('.zenith') === "true") {
    document.querySelectorAll('.zenith').forEach((el) => {
        el.classList.remove('hidden');      
    });
    document.querySelectorAll('.dreadful').forEach((el) => {
        el.classList.add('hidden');     
    });
    document.querySelectorAll('.mystic').forEach((el) => {
        el.classList.add('hidden');     
    });
    document.querySelectorAll('.venerated').forEach((el) => {
        el.classList.add('hidden');     
    });
    document.querySelectorAll('.selected').forEach((el) => {
        el.classList.remove('selected');      
    });
    document.getElementById('zenithButton').classList.add('selected');
}

//-------------Load Localstorage for Venerated -------------//
if (localStorage.getItem('.venerated') === "true") {
    document.querySelectorAll('.venerated').forEach((el) => {
        el.classList.remove('hidden');      
    });
    document.querySelectorAll('.dreadful').forEach((el) => {
        el.classList.add('hidden');     
    });
    document.querySelectorAll('.zenith').forEach((el) => {
        el.classList.add('hidden');     
    });
    document.querySelectorAll('.mystic').forEach((el) => {
        el.classList.add('hidden');     
    });
    document.querySelectorAll('.selected').forEach((el) => {
        el.classList.remove('selected');      
    });
    document.getElementById('veneratedButton').classList.add('selected');
}

//-------------Load Localstorage for All button -------------//
if (localStorage.getItem('allButton') === "true") {
    document.querySelectorAll('.listChild').forEach((el) => {
        el.classList.remove('hidden');
});
document.querySelectorAll('.selected').forEach((el) => {
    el.classList.remove('selected');      
});
document.getElementById('allButton').classList.add('selected');
}
//----------------------------------------------------------//
