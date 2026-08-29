document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       BLOG SEARCH
    ========================= */

    const searchInput = document.getElementById("searchInput");
    const cards = document.querySelectorAll(".blog-card");
    const noResults = document.getElementById("noResults");

    if (searchInput) {

        searchInput.addEventListener("input", () => {

            const query =
                searchInput.value.toLowerCase().trim();

            let found = 0;

            cards.forEach(card => {

                const title = card.dataset.title
                    ? card.dataset.title.toLowerCase()
                    : "";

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


    /* =========================
       REGISTER
    ========================= */

    const registerForm =
        document.getElementById("registerForm");

    if (registerForm) {

        registerForm.addEventListener(
            "submit",
            async (event) => {

                event.preventDefault();

                const name =
                    document.getElementById(
                        "registerName"
                    ).value.trim();

                const email =
                    document.getElementById(
                        "registerEmail"
                    ).value.trim();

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


                /* Check password */

                if (password !== confirmPassword) {

                    if (message) {
                        message.textContent =
                            "Passwords do not match.";
                    }

                    return;
                }


                try {

                    const response =
                        await fetch(
                            "http://localhost:3000/api/register",
                            {
                                method: "POST",

                                headers: {
                                    "Content-Type":
                                        "application/json"
                                },

                                body: JSON.stringify({
                                    name: name,
                                    email: email,
                                    password: password
                                })
                            }
                        );


                    const data =
                        await response.json();


                    if (response.ok) {

                        if (message) {

                            message.textContent =
                                "Registration successful! Redirecting...";

                        }


                        setTimeout(() => {

                            window.location.href =
                                "login.html";

                        }, 1000);


                    } else {

                        if (message) {

                            message.textContent =
                                data.message ||
                                "Registration failed.";

                        }

                    }


                } catch (error) {

                    console.error(error);

                    if (message) {

                        message.textContent =
                            "Cannot connect to server. Please start the backend.";

                    }

                }

            }
        );

    }


    /* =========================
       LOGIN
    ========================= */

    const loginForm =
        document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener(
            "submit",
            async (event) => {

                event.preventDefault();


                const email =
                    document.getElementById(
                        "loginEmail"
                    ).value.trim();


                const password =
                    document.getElementById(
                        "loginPassword"
                    ).value;


                const message =
                    document.getElementById(
                        "loginMessage"
                    );


                try {

                    const response =
                        await fetch(
                            "http://localhost:3000/api/login",
                            {
                                method: "POST",

                                headers: {
                                    "Content-Type":
                                        "application/json"
                                },

                                body: JSON.stringify({
                                    email: email,
                                    password: password
                                })
                            }
                        );


                    const data =
                        await response.json();


                    if (response.ok) {

                        /*
                           SAVE LOGIN SESSION
                        */

                        sessionStorage.setItem(
                            "loggedIn",
                            "true"
                        );


                        sessionStorage.setItem(
                            "userEmail",
                            email
                        );


                        if (message) {

                            message.textContent =
                                "Login successful! Redirecting...";

                        }


                        setTimeout(() => {

                            window.location.href =
                                "dashboard.html";

                        }, 1000);


                    } else {

                        if (message) {

                            message.textContent =
                                data.message ||
                                "Invalid email or password.";

                        }

                    }


                } catch (error) {

                    console.error(error);

                    if (message) {

                        message.textContent =
                            "Cannot connect to server. Please start the backend.";

                    }

                }

            }
        );

    }


    /* =========================
       CREATE / EDIT BLOG
    ========================= */

    const blogForm =
        document.getElementById("blogForm");


    if (blogForm) {

        const editBlogId =
            sessionStorage.getItem(
                "editBlogId"
            );


        /* Load blog when editing */

        if (editBlogId) {

            loadBlogForEdit(
                editBlogId
            );

        }


        /* Submit blog */

        blogForm.addEventListener(
            "submit",
            async (event) => {

                event.preventDefault();


                const title =
                    document.getElementById(
                        "blogTitle"
                    ).value.trim();


                const category =
                    document.getElementById(
                        "blogCategory"
                    ).value;


                const content =
                    document.getElementById(
                        "blogContent"
                    ).value.trim();


                const message =
                    document.getElementById(
                        "blogMessage"
                    );


                if (
                    !title ||
                    !category ||
                    !content
                ) {

                    if (message) {

                        message.textContent =
                            "Please fill all fields.";

                    }

                    return;

                }


                try {

                    let response;


                    /* =========================
                       UPDATE BLOG
                    ========================= */

                    if (editBlogId) {

                        response =
                            await fetch(
                                `http://localhost:3000/api/blogs/${editBlogId}`,
                                {
                                    method: "PUT",

                                    headers: {
                                        "Content-Type":
                                            "application/json"
                                    },

                                    body: JSON.stringify({
                                        title: title,
                                        category: category,
                                        content: content
                                    })
                                }
                            );

                    }


                    /* =========================
                       CREATE BLOG
                    ========================= */

                    else {

                        response =
                            await fetch(
                                "http://localhost:3000/api/blogs",
                                {
                                    method: "POST",

                                    headers: {
                                        "Content-Type":
                                            "application/json"
                                    },

                                    body: JSON.stringify({
                                        title: title,
                                        category: category,
                                        content: content
                                    })
                                }
                            );

                    }


                    const data =
                        await response.json();


                    if (response.ok) {

                        if (message) {

                            message.textContent =
                                editBlogId
                                    ? "Blog updated successfully!"
                                    : "Blog published successfully!";

                        }


                        /*
                           Remove edit mode
                        */

                        sessionStorage.removeItem(
                            "editBlogId"
                        );


                        setTimeout(() => {

                            window.location.href =
                                "dashboard.html";

                        }, 800);


                    } else {

                        if (message) {

                            message.textContent =
                                data.message ||
                                "Operation failed.";

                        }

                    }


                } catch (error) {

                    console.error(error);

                    if (message) {

                        message.textContent =
                            "Cannot connect to backend server.";

                    }

                }

            }
        );

    }


    /* =========================
       LOAD BLOG FOR EDIT
    ========================= */

    async function loadBlogForEdit(id) {

        try {

            const response =
                await fetch(
                    "http://localhost:3000/api/blogs"
                );


            const blogs =
                await response.json();


            const blog =
                blogs.find(
                    item =>
                        item.id === parseInt(id)
                );


            if (!blog) {

                sessionStorage.removeItem(
                    "editBlogId"
                );

                return;

            }


            document.getElementById(
                "blogTitle"
            ).value = blog.title;


            document.getElementById(
                "blogCategory"
            ).value = blog.category;


            document.getElementById(
                "blogContent"
            ).value = blog.content;


        } catch (error) {

            console.error(error);

        }

    }


    /* =========================
       DASHBOARD
    ========================= */

    const dashboardBlogs =
        document.getElementById(
            "dashboardBlogs"
        );


    if (dashboardBlogs) {

        loadBlogs();

    }


    /* =========================
       LOAD BLOGS
    ========================= */

    async function loadBlogs() {

        try {

            const response =
                await fetch(
                    "http://localhost:3000/api/blogs"
                );


            const blogs =
                await response.json();


            if (blogs.length === 0) {

                dashboardBlogs.innerHTML =
                    "<p>No blogs found.</p>";

                return;

            }


            dashboardBlogs.innerHTML = "";


            blogs.forEach(blog => {

                const article =
                    document.createElement(
                        "article"
                    );


                article.className =
                    "dashboard-item";


                article.innerHTML = `

                    <div>

                        <span class="category">
                            ${blog.category}
                        </span>

                        <h3>
                            ${blog.title}
                        </h3>

                        <p>
                            Published · ${blog.date}
                        </p>

                        <p>
                            ${blog.content}
                        </p>

                    </div>

                    <div class="actions">

                        <button
                            class="small-btn edit-btn"
                            data-id="${blog.id}">
                            Edit
                        </button>

                        <button
                            class="small-btn delete-btn"
                            data-id="${blog.id}">
                            Delete
                        </button>

                    </div>
                `;


                dashboardBlogs.appendChild(
                    article
                );

            });


            /* =========================
               DELETE BLOG
            ========================= */

            const deleteButtons =
                dashboardBlogs.querySelectorAll(
                    ".delete-btn"
                );


            deleteButtons.forEach(button => {

                button.addEventListener(
                    "click",
                    async () => {

                        const blogId =
                            button.dataset.id;


                        const confirmDelete =
                            confirm(
                                "Are you sure you want to delete this blog?"
                            );


                        if (!confirmDelete) {
                            return;
                        }


                        try {

                            const response =
                                await fetch(
                                    `http://localhost:3000/api/blogs/${blogId}`,
                                    {
                                        method: "DELETE"
                                    }
                                );


                            const data =
                                await response.json();


                            if (response.ok) {

                                loadBlogs();

                            } else {

                                alert(
                                    data.message ||
                                    "Unable to delete blog."
                                );

                            }


                        } catch (error) {

                            console.error(error);

                            alert(
                                "Cannot connect to backend server."
                            );

                        }

                    }
                );

            });


            /* =========================
               EDIT BLOG
            ========================= */

            const editButtons =
                dashboardBlogs.querySelectorAll(
                    ".edit-btn"
                );


            editButtons.forEach(button => {

                button.addEventListener(
                    "click",
                    () => {

                        const blogId =
                            button.dataset.id;


                        sessionStorage.setItem(
                            "editBlogId",
                            blogId
                        );


                        window.location.href =
                            "create-blog.html";

                    }
                );

            });


        } catch (error) {

            console.error(error);

            dashboardBlogs.innerHTML =
                "<p>Cannot connect to backend server.</p>";

        }

    }


    /* =========================
       CREATE BLOG LINK
       CLEAR EDIT MODE
    ========================= */

    const createBlogLinks =
        document.querySelectorAll(
            'a[href="create-blog.html"]'
        );


    createBlogLinks.forEach(link => {

        link.addEventListener(
            "click",
            () => {

                sessionStorage.removeItem(
                    "editBlogId"
                );

            }
        );

    });

});