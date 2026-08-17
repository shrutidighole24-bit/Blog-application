document.addEventListener("DOMContentLoaded", () => {

    const searchInput =
        document.getElementById("searchInput");

    const cards =
        document.querySelectorAll(".blog-card");

    const noResults =
        document.getElementById("noResults");


    if (searchInput) {

        searchInput.addEventListener("input", () => {

            const query =
                searchInput.value
                    .toLowerCase()
                    .trim();

            let found = 0;


            cards.forEach(card => {

                const title =
                    card.dataset.title.toLowerCase();

                if (title.includes(query)) {

                    card.style.display = "block";

                    found++;

                } else {

                    card.style.display = "none";

                }

            });


            if (noResults) {

                noResults.classList.toggle(
                    "hidden",
                    found !== 0
                );

            }

        });

    }

    const registerForm =
        document.getElementById("registerForm");


    if (registerForm) {

        registerForm.addEventListener(
            "submit",
            (event) => {

                event.preventDefault();


                const name =
                    document.getElementById(
                        "registerName"
                    ).value;

                const email =
                    document.getElementById(
                        "registerEmail"
                    ).value;

                const password =
                    document.getElementById(
                        "registerPassword"
                    ).value;

                const confirmPassword =
                    document.getElementById(
                        "confirmPassword"
                    ).value;


                const message =
                    document.getElementById(
                        "registerMessage"
                    );


                if (password !== confirmPassword) {

                    message.textContent =
                        "Passwords do not match.";

                    return;

                }


                /* Save user */

                const user = {

                    name: name,

                    email: email

                };


                localStorage.setItem(
                    "blogUser",
                    JSON.stringify(user)
                );


                message.textContent =
                    "Registration successful! Redirecting to login...";


                setTimeout(() => {

                    window.location.href =
                        "login.html";

                }, 1000);

            }
        );

    }

    const loginForm =
        document.getElementById("loginForm");


    if (loginForm) {

        loginForm.addEventListener(
            "submit",
            (event) => {

                event.preventDefault();


                const email =
                    document.getElementById(
                        "loginEmail"
                    ).value;


                const message =
                    document.getElementById(
                        "loginMessage"
                    );


                const user =
                    JSON.parse(
                        localStorage.getItem(
                            "blogUser"
                        ) || "null"
                    );


                if (user && email === user.email) {

                    message.textContent =
                        "Login successful! Redirecting...";


                    setTimeout(() => {

                        window.location.href =
                            "dashboard.html";

                    }, 700);

                } else {

                    message.textContent =
                        "Please register an account first.";

                }

            }
        );

    }

    const blogForm =
        document.getElementById("blogForm");


    if (blogForm) {

        blogForm.addEventListener(
            "submit",
            (event) => {

                event.preventDefault();


                const title =
                    document.getElementById(
                        "blogTitle"
                    ).value;

                const category =
                    document.getElementById(
                        "blogCategory"
                    ).value;

                const content =
                    document.getElementById(
                        "blogContent"
                    ).value;


                const blogs =
                    JSON.parse(
                        localStorage.getItem(
                            "blogs"
                        ) || "[]"
                    );


                const newBlog = {

                    title: title,

                    category: category,

                    content: content,

                    date:
                        new Date()
                            .toLocaleDateString()

                };


                blogs.push(newBlog);


                localStorage.setItem(
                    "blogs",
                    JSON.stringify(blogs)
                );


                document.getElementById(
                    "blogMessage"
                ).textContent =
                    "Blog published successfully!";


                blogForm.reset();

            }
        );

    }

    const deleteButtons =
        document.querySelectorAll(
            ".delete-btn"
        );


    deleteButtons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const confirmDelete =
                    confirm(
                        "Are you sure you want to delete this blog?"
                    );


                if (confirmDelete) {

                    const blog =
                        button.closest(
                            ".dashboard-item"
                        );


                    if (blog) {

                        blog.remove();

                    }

                }

            }
        );

    });


    const editButtons =
        document.querySelectorAll(
            ".edit-btn"
        );

editButtons.forEach(button => {

    button.addEventListener("click", () => {

        window.location.href = "create-blog.html";

    });

});

});