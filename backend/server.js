const express = require("express");
const cors = require("cors");

const app = express();

const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());


// =========================
// DATA
// =========================

const users = [];
const blogs = [];


// =========================
// HOME
// =========================

app.get("/", (req, res) => {
    res.send("Blog Application Backend is running!");
});


// =========================
// REGISTER API
// =========================

app.post("/api/register", (req, res) => {

    const { name, email, password } = req.body;

    if (!name || !email || !password) {

        return res.status(400).json({
            message: "All fields are required"
        });

    }

    const existingUser =
        users.find(user => user.email === email);

    if (existingUser) {

        return res.status(400).json({
            message: "Email already registered"
        });

    }

    const newUser = {
        name: name,
        email: email,
        password: password
    };

    users.push(newUser);

    console.log("Registered user:", email);

    res.status(201).json({

        message: "User registered successfully",

        user: {
            name: name,
            email: email
        }

    });

});


// =========================
// LOGIN API
// =========================

app.post("/api/login", (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {

        return res.status(400).json({
            message: "Email and password are required"
        });

    }

    const user =
        users.find(
            user =>
                user.email === email &&
                user.password === password
        );

    if (!user) {

        return res.status(401).json({
            message: "Invalid email or password"
        });

    }

    res.status(200).json({

        message: "Login successful",

        user: {
            name: user.name,
            email: user.email
        }

    });

});


// =========================
// CREATE BLOG API
// =========================

app.post("/api/blogs", (req, res) => {

    const { title, category, content } = req.body;


    // Check required fields

    if (!title || !category || !content) {

        return res.status(400).json({

            message: "Title, category and content are required"

        });

    }


    // Create blog

    const newBlog = {

        id: blogs.length + 1,

        title: title,

        category: category,

        content: content,

        date: new Date().toLocaleDateString()

    };


    // Save blog

    blogs.push(newBlog);


    console.log("New blog created:", title);


    // Send response

    res.status(201).json({

        message: "Blog published successfully",

        blog: newBlog

    });

});


// =========================
// GET ALL BLOGS API
// =========================

app.get("/api/blogs", (req, res) => {

    res.status(200).json(blogs);

});

app.delete("/api/blogs/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const blogIndex = blogs.findIndex(
        blog => blog.id === id
    );

    if (blogIndex === -1) {

        return res.status(404).json({
            message: "Blog not found"
        });

    }

    const deletedBlog = blogs.splice(blogIndex, 1)[0];

    console.log(
        "Deleted blog:",
        deletedBlog.title
    );

    res.status(200).json({

        message: "Blog deleted successfully",

        blog: deletedBlog

    });

});

// =========================
// UPDATE BLOG API
// =========================

app.put("/api/blogs/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const { title, category, content } = req.body;

    const blog = blogs.find(blog => blog.id === id);

    if (!blog) {

        return res.status(404).json({
            message: "Blog not found"
        });

    }

    if (!title || !category || !content) {

        return res.status(400).json({
            message: "Title, category and content are required"
        });

    }

    blog.title = title;
    blog.category = category;
    blog.content = content;

    console.log("Blog updated:", blog.title);

    res.status(200).json({
        message: "Blog updated successfully",
        blog: blog
    });

});

// =========================
// START SERVER
// =========================

app.listen(PORT, () => {

    console.log(
        `Server running at http://localhost:${PORT}`
    );

});