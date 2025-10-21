const accessBank = function(){
    let ussd =prompt('Enter Access bank USSD code');
    if(ussd ='*901#'){
        let option = prompt (`Access Bank
            1. Check balance
            2. Transfers
            3. Airtime
            4. Other services`);
    }
    else{
        alert('Wrong output')
    }
    }
    accessBank();