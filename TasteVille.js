
<script>
document.getElementById("feedbackForm").addEventListener("submit",function(event){
event.preventDefault();
let name=document.getElementById("name").value.trim();
let email=document.getElementById("email").value.trim();
let rating=document.getElementById("rating").value;
let message=document.getElementById("message").value.trim();
if(name===""||email===""||rating===""||message===""){
alert("Please fill in all the fields!");
return;
}
let emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if(!emailPattern.test(email)){
alert("Please enter a valid email address!");
return;
}
let feedbackDisplay=document.getElementById("feedbackDisplay");
let review=document.createElement("div");
review.className="review";
let heading=document.createElement("h3");
heading.textContent="Customer: "+name;
let ratingText=document.createElement("p");
ratingText.textContent="Rating: "+rating;
let feedbackText=document.createElement("p");
feedbackText.textContent="Feedback: "+message;
review.appendChild(heading);
review.appendChild(ratingText);
review.appendChild(feedbackText);
if(feedbackDisplay.textContent.includes("No feedback submitted yet.")){
feedbackDisplay.innerHTML="";
}
feedbackDisplay.appendChild(review);
alert("Thank you for your feedback!");
document.getElementById("feedbackForm").reset();
});
</script>
