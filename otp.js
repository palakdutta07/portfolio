function generateOTP() {
      let otp = '';

      for (let i = 0; i < 6; i++) {
        otp += Math.floor(Math.random() * 10); // random digit 0-9
      }

      document.getElementById("otp").innerText = otp;
    }
    function EnterOTP(){
        let Fill = "";
      for (let i = 0; i < 6; i++) {
        Fill += Math.floor(Math.random() * 10); 
       
      }
       document.getElementById("Fill").innerText=Fill;
    }