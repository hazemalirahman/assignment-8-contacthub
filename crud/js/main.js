 
 
var contactImageInput = document.getElementById("photoInput");
var contactNameInput = document.getElementById("fullName");
var contactPhoneNumberInput = document.getElementById("phoneNumber");
var contactEmailAddressInput = document.getElementById("emailAddress");
var contactAddressInput = document.getElementById("address");
var contactNotesInput = document.getElementById("notes");
var contactIsFavorite = document.getElementById("isFavorite");
var contactIsEmergency = document.getElementById("isEmergency");


var rowData = document.getElementById("rowData");
var rowHeader = document.getElementById("rowHeader");
var sidebar = document.getElementById("sidebar");

var contactList = [] ;


var contactDataFromLocalStorage = localStorage.getItem("contactData");



displayHeader()



if(contactDataFromLocalStorage ) {

    contactList = JSON.parse(contactDataFromLocalStorage);
    displayContact()
    displayHeader()

}



function addContact() {

  if( validFullName() && validPhoneNumber() && validEmail()  ) {

    
    var contactObject = {
        
      image:  contactImageInput.files[0] ? "./images/" + contactImageInput.files[0].name : "./images/istockphoto-1980276924-612x612.jpg "  ,

      name: contactNameInput.value,

      phone: contactPhoneNumberInput.value,

      emailAddress: contactEmailAddressInput.value,

      address: contactAddressInput.value,

      notes: contactNotesInput.value,
      
      isFavorite: contactIsFavorite.checked,

      isEmergency: contactIsEmergency.checked

    }

    contactList.push(contactObject);

    
    displayContact()
    clearContact()

    localStorage.setItem("contactData", JSON.stringify(contactList));

  }
}




// var rowHeader = document.getElementById("rowHeader");

var favoritesList = document.getElementById("favoritesList");
var emergencyList = document.getElementById("emergencyList");






function displaySidebar(){

  var favCount = 0;

for (var i = 0; i < contactList.length; i++) {
  // console.log(isFavorite);
  
  if (contactList[i].isFavorite) {   
    favCount++;
  }
}


  var emergCount = 0;

for (var i = 0; i < contactList.length; i++) {
  // console.log(isFavorite);
  
  if (contactList[i].isEmergency) {   
    emergCount++;
  }
}

  var box = "" ;

    for (var  i = 0 ; i < contactList.length ; i++) {

      box = `
  
          
            <div class="sidebar-section">
              <div class="sidebar-header">
                <i class="fas fa-star"></i>
                <h3>Favorites</h3>
              </div>
              <p class="sidebar-subtitle">Quick access to starred contacts</p>


              <div class="favorites-list" id="favoritesList">


                <div class="sidebar-contact-card">
                  <div class="sidebar-contact-avatar" style="background: #3b82f6">
                    SG
                  </div>
                  <div class="sidebar-contact-info">
                    <h5> ${ contactList[i].name } </h5>
                    <p> ${ contactList[i].phone } </p>
                  </div>
                  <button class="sidebar-call-btn favorites-call">
                    <i class="fas fa-phone"></i>
                  </button>
                </div>


              </div>

            </div>

            <!-- Emergency Section -->

            <div class="sidebar-section">
              <div class="sidebar-header">
                <i class="fas fa-heartbeat"></i>
                <h3>Emergency</h3>
              </div>
              <p class="sidebar-subtitle">
                Important contacts for urgent calls
              </p>

              <div class="emergency-list" id="emergencyList">

           
                <div class="sidebar-contact-card">
                  <div class="sidebar-contact-avatar" style="background: #3b82f6">
                    SG
                  </div>
                  <div class="sidebar-contact-info">
                    <h5>${ contactList[i].name }</h5>
                    <p>${ contactList[i].phone   } </p>
                  </div>
                  <button class="sidebar-call-btn favorites-call">
                    <i class="fas fa-phone"></i>
                  </button>
                </div>

              </div>

            </div>

      `
    }

  sidebar.innerHTML = box ;

}



function displayHeader(){

  var favCount = 0;

for (var i = 0; i < contactList.length; i++) {
  // console.log(isFavorite);
  
  if (contactList[i].isFavorite) {   
    favCount++;
  }
}


  var emergCount = 0;

for (var i = 0; i < contactList.length; i++) {
  // console.log(isFavorite);
  
  if (contactList[i].isEmergency) {   
    emergCount++;
  }
}


  var box = "" ;

    for (var  i = 0 ; i < contactList.length ; i++) {

      box = `
  
          <div class="col-md-4">
              <div class="stat-card stat-total">
                <div class="stat-icon">
                  <i class="fas fa-users"></i>
                </div>
                <div class="stat-info">
                  <div class="stat-label">TOTAL</div>
                  <div class="stat-value" id="totalContacts"> ${ contactList.length } </div>
                </div>
              </div>
            </div>
            <div class="col-md-4">
              <div class="stat-card stat-favorites">
                <div class="stat-icon">
                  <i class="fas fa-star"></i>
                </div>
                <div class="stat-info">
                  <div class="stat-label">FAVORITES</div>
                  <div class="stat-value" id="favoritesCount"> ${ favCount } </div>
                </div>
              </div>
            </div>
            <div class="col-md-4">
              <div class="stat-card stat-emergency">
                <div class="stat-icon">
                  <i class="fas fa-heartbeat"></i>
                </div>
                <div class="stat-info">
                  <div class="stat-label">EMERGENCY</div>
                  <div class="stat-value" id="emergencyCount"> ${ emergCount } </div>
                </div>
              </div>
            </div> 
      `
    }

  rowHeader.innerHTML = box ;

}




function displayContact() {

  var box = "" ;

  for (var  i = 0 ; i < contactList.length ; i++) {

      box += `


        <div class="col-md-6">

                    <div class="contact-card">
                       <div class="contact-header">
                          <div class="contact-avatar bg-primary favorite emergency"> 

                            US  

                          </div>
                          <div class="contact-info">
                            <h4> ${ contactList[i].name } </h4>
                          </div>
                        </div>
                        <div class="contact-details">
                          <div class="contact-detail phone">
                            <i class="fas fa-phone"></i>
                            <span> ${ contactList[i].phone } </span>
                          </div>
                          <div class="contact-detail email">
                            <i class="fas fa-envelope"></i>
                            <span>${ contactList[i].emailAddress }</span>
                          </div>
                          <div class="contact-detail address">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${ contactList[i].address } </span>
                          </div>
                        </div>
                        <div class="contact-tags ">
                          <span class="tag family"> ${ contactList[i].isFavorite } </span>
                          <span class="tag emergency ">
                            <i class="fas fa-heartbeat"></i> ${ contactList[i].isEmergency } </span>
                        </div>

                        <div class="d-flex justify-content-center  gap-2">

                          <button class="contact-action call" title="Call">
                            <i class="fas fa-phone"></i>
                          </button>
                          <button class="contact-action email" title="Email">
                            <i class="fas fa-envelope"></i>
                          </button>
                          <button
                            class="contact-action favorite active"
                            title="Favorite"
                          >
                            <i class="fas fa-star"></i>
                          </button>
                          <button
                            class="contact-action emergency active"
                            title="Emergency"
                          >
                            <i class="fas fa-heart"></i>
                          </button>
                          <button  onclick="readyToUpdate( ${i} )" class="contact-action" title="Edit">
                            <i class="fas fa-edit"></i>
                          </button>
                          <button  onclick="deleteContact( ${i} )" class="contact-action delete" title="Delete">
                            <i class="fas fa-trash"></i>
                          </button>
                        </div>
                      </div>

                    </div>
        
        `
    }
    
    rowData.innerHTML = box ;

    // favoritesList.innerHTML = box ;

    // emergencyList.innerHTML = box ;

}


function clearContact() {
    
    contactImageInput.value = "" 
    contactNameInput.value = "" 
    contactPhoneNumberInput.value = "" 
    contactEmailAddressInput.value = "" 
    contactAddressInput.value = "" 
    contactNotesInput.value = "" 
    contactIsFavorite.checked = false
    contactIsEmergency.checked = false
}

function deleteContact(index) {

  contactList.splice(index, 1);
    
  displayContact(); 

  localStorage.setItem("contactData", JSON.stringify(contactList));
}



var addContactBtn = document.getElementById("addContactBtn");

var updatedIndex = 0 ;


function readyToUpdate(index){

  updatedIndex = index ;


  contactNameInput.value = contactList[index].name;

  contactPhoneNumberInput.value = contactList[index].phone;

  contactEmailAddressInput.value = contactList[index].emailAddress;

  contactAddressInput.value = contactList[index].address;

  contactNotesInput.value = contactList[index].notes;

  contactIsFavorite.checked = contactList[index].isFavorite;
  
  contactIsEmergency.checked = contactList[index].isEmergency;


  document.getElementById("saveContactBtn").classList.add("d-none");

  document.getElementById("updateContactBtn").classList.remove("d-none");

  bootstrap.Modal.getOrCreateInstance(document.getElementById("addContactModal")).show()

}



function updateContact() {

  var contactObject = {
        
    image:  contactImageInput.files[0] ? "./images/" + contactImageInput.files[0].name : "./images/istockphoto-1980276924-612x612.jpg "  ,

    name: contactNameInput.value,

    phone: contactPhoneNumberInput.value,

    emailAddress: contactEmailAddressInput.value,

    address: contactAddressInput.value,

    notes: contactNotesInput.value,
      
    isFavorite: contactIsFavorite.checked,

    isEmergency: contactIsEmergency.checked

  }

  contactList.splice(updatedIndex, 1 , contactObject);

  deleteContact();
  clearContact()

  localStorage.setItem("contactData", JSON.stringify(contactList));

  document.getElementById("saveContactBtn").classList.add("d-none");
  document.getElementById("updateContactBtn").classList.remove("d-none");

}





var searchInput = document.getElementById("searchInput");

function searchContact() {

  console.log(searchInput.value);
  
  userText = searchInput.value;
  
  
  var box = "" ;

    for (var  i = 0 ; i < contactList.length ; i++) {

      if(contactList[i].name.toLowerCase().includes(userText.toLowerCase() )) { 

        box += `

          <div class="col-md-6">

                      <div class="contact-card">
                        <div class="contact-header">
                          <div
                            class="contact-avatar bg-primary favorite emergency"
                          
                          >
                            US
                            

                          </div>
                          <div class="contact-info">
                            <h4> ${ contactList[i].name } </h4>
                          </div>
                        </div>
                        <div class="contact-details">
                          <div class="contact-detail phone">
                            <i class="fas fa-phone"></i>
                            <span>${ contactList[i].phone }</span>
                          </div>
                          <div class="contact-detail email">
                            <i class="fas fa-envelope"></i>
                            <span>${ contactList[i].emailAddress }</span>
                          </div>
                          <div class="contact-detail address">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${ contactList[i].address }</span>
                          </div>
                        </div>
                        <div class="contact-tags">
                          <span class="tag family">${ contactList[i].isFavorite }</span>
                          <span class="tag emergency">
                            <i class="fas fa-heartbeat"></i> ${ contactList[i].isEmergency } </span>
                        </div>

                        <div class="d-flex justify-content-center  gap-2">

                          <button class="contact-action call" title="Call">
                            <i class="fas fa-phone"></i>
                          </button>
                          <button class="contact-action email" title="Email">
                            <i class="fas fa-envelope"></i>
                          </button>
                          <button
                            class="contact-action favorite active"
                            title="Favorite"
                          >
                            <i class="fas fa-star"></i>
                          </button>
                          <button
                            class="contact-action emergency active"
                            title="Emergency"
                          >
                            <i class="fas fa-heart"></i>
                          </button>
                          <button  onclick="readyToUpdate( ${i} )" class="contact-action" title="Edit">
                            <i class="fas fa-edit"></i>
                          </button>
                          <button  onclick="deleteContact( ${i} )" class="contact-action delete" title="Delete">
                            <i class="fas fa-trash"></i>
                          </button>
                        </div>
                      </div>

                    </div>
        
          `
      }
    } 

  rowData.innerHTML = box ;
  
}  




function validFullName() {

  var contactNameRegex = /^[A-Za-z][a-z ]{2,10}?[A-Za-z][a-z ]{2,10}$/;

  var contactName = contactNameInput.value;


  if(contactNameRegex.test(contactName)) {

    console.log("valid name");

    contactNameInput.classList.add("is-valid");
    contactNameInput.classList.remove("is-invalid");

    document.getElementById("nameError").classList.add("d-none");

    return true ;

  }else {

    console.log("invalid name"); 

    contactNameInput.classList.add("is-invalid");
    contactNameInput.classList.remove("is-valid");

    document.getElementById("nameError").classList.remove("d-none");

    return false ;
  }    

}


function validPhoneNumber() {

  var contactPhoneRegex = /^01[0125][0-9]{8}$/ ; 

  var conatctPhone = contactPhoneNumberInput.value;

  if(contactPhoneRegex.test(conatctPhone)) {

    console.log("valid phone");   

    contactPhoneNumberInput.classList.add("is-valid");
    contactPhoneNumberInput.classList.remove("is-invalid");

    document.getElementById("phoneError").classList.add("d-none");

    return true ;
  
  }else {

    console.log("invalid phone");
    contactPhoneNumberInput.classList.add("is-invalid");
    contactPhoneNumberInput.classList.remove("is-valid"); 

    document.getElementById("phoneError").classList.remove("d-none");

    return false ;
  }
}

function validEmail(){

  var emailRegex = /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/ ;

  var contactEmail  = contactEmailAddressInput.value ;

  if( emailRegex.test(contactEmail) ){

    console.log("valid email");

    contactEmailAddressInput.classList.add("is-valid");
    contactEmailAddressInput.classList.remove("is-invalid");

    document.getElementById("emailError").classList.add("d-none");

    return true ;

  }else{

    console.log("invalid email");

    contactEmailAddressInput.classList.add("is-invalid")
    contactEmailAddressInput.classList.add("is-valid")

    document.getElementById("emailError").classList.remove("d-none")

  }


}