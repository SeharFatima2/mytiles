const categories = document.querySelectorAll(".category-item");

categories.forEach(item => {
  item.addEventListener("mouseenter", () => {

    const target = item.getAttribute("data-target");

    document.querySelectorAll(".subcategory").forEach(sub => {
      sub.style.display = "none";
    });

    document.getElementById(target).style.display = "block";
  });
});
// Simple fade-in animation on scroll
const boxes = document.querySelectorAll(".why-box");

window.addEventListener("scroll", () => {
  boxes.forEach(box => {
    const boxTop = box.getBoundingClientRect().top;
    if (boxTop < window.innerHeight - 100) {
      box.style.opacity = "1";
      box.style.transform = "translateY(0)";
    }
  });
});

const filters = document.querySelectorAll("select");
const cards = document.querySelectorAll(".card");

filters.forEach(filter => {
  filter.addEventListener("change", filterProjects);
});

function filterProjects() {
  const collection = document.getElementById("collectionFilter").value;
  const location = document.getElementById("locationFilter").value;
  const type = document.getElementById("typeFilter").value;

  cards.forEach(card => {
    let show = true;

    if (collection !== "all" && !card.classList.contains(collection)) show = false;
    if (location !== "all" && !card.classList.contains(location)) show = false;
    if (type !== "all" && !card.classList.contains(type)) show = false;

    card.style.display = show ? "block" : "none";
  });
}



document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault(); // Form submit rok diya

  let valid = true;

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");

  clearErrors();

  // Name validation
  if (name.value.trim() === "") {
    showError(name, "Name is required");
    valid = false;
  }

  // Email validation
  if (email.value.trim() === "") {
    showError(email, "Email is required");
    valid = false;
  } else if (!email.value.includes("@")) {
    showError(email, "Enter a valid email");
    valid = false;
  }

  // Phone validation
  if (phone.value.trim() === "") {
    showError(phone, "Phone Number is required");
    valid = false;
  }

  // Subject validation
  if (subject.value.trim() === "") {
    showError(subject, "Subject is required");
    valid = false;
  }

  // Message validation
  if (message.value.trim().length < 10) {
    showError(message, "Message must be at least 10 characters");
    valid = false;
  }

  if (valid) {
    alert("Message sent successfully!");
    this.reset(); 
  }
});

// Show error message
function showError(input, msg) {
  input.nextElementSibling.innerText = msg;
}

// Clear all errors
function clearErrors() {
  document.querySelectorAll(".error").forEach(err => err.innerText = "");
}

function redirectPage() {
            var target = document.getElementById("tileLinker").value;
            if (target !== "") window.location.href = target;
        }

        document.querySelectorAll('.faq-question').forEach(button => {
            button.addEventListener('click', () => {
                const item = button.parentElement;
                item.classList.toggle('active');
            });
        });



document.addEventListener("DOMContentLoaded", function () {
    const btn = document.querySelector(".scroll-to-grid");
    const targetSection = document.querySelector(".hero-section1");

    if (btn && targetSection) {
        btn.addEventListener("click", function (e) {
            e.preventDefault();

            const offset = 120; // fixed navbar height adjust
            const topPos =
                targetSection.getBoundingClientRect().top +
                window.pageYOffset -
                offset;

            window.scrollTo({
                top: topPos,
                behavior: "smooth"
            });
        });
    }
});

 function redirectPage() {
            var target = document.getElementById("tileLinker").value;
            if (target !== "") window.location.href = target;
        }

        document.querySelectorAll('.faq-question').forEach(button => {
            button.addEventListener('click', () => {
                const item = button.parentElement;
                item.classList.toggle('active');
            });
        });


