function loginsubmit(event) {
event.preventDefault();

let email = document.getElementById("email").value;
let password = document.getElementById("password").value;

	if (email ==="jakepavia86@gmail.com" && password === 	        	    "pogiako123") {
       		 alert("Login Succesful!");
	} else if (email === "") {
      		 alert("Please enter your email");
	} else if (password === "") {
      		 alert("Please enter your password");
	} else { 
		 alert("Wrong Credentials!"); 
	}
       
}