// 7)  შექმენი ვებგვერდი სათაურითა და ტექსტით.
//  გვერდის გახსნიდან 4 წამის შემდეგ გამოაჩინე სარეკლამო ბანერი.
//  ბანერში დაამატე ღილაკი "Close".
//  ღილაკზე დაჭერისას ბანერი გაქრეს.
const banner = document.getElementById("banner");
const closebtn = document.getElementById("closebtn");

setTimeout(() => {
  banner.style.display = "block";
}, 4000);

closebtn.addEventListener("click", () => {
  banner.style.display = "none";
});
