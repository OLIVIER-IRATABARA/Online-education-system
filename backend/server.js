const express = require('express');
const cors = require('cors');
const mongoose = require("mongoose")
 const app = express()

 app.use(cors({
    origin:'http://localhost:5173',
    credentials : true
 }
 ))
app.use(express.json())
mongoose.connect("mongodb://127.0.0.1:27017/OES")
.then(() => console.log("Connected to MongoDB"))
.catch((err) => console.log(err))

const UserSchema = new mongoose.Schema({
    userName: String,
    trade : String,
    email: String,
    password: String
})
const student = mongoose.model("student", UserSchema)

const teacherschema = new mongoose.Schema({
    username: String,
    email: String,
    password: String
})
const teacher = mongoose.model("teacher", teacherschema)
const AssignmentCreate = new mongoose.Schema({
    id : String,
    title : String,
    Questions : [{
        questionText : String,
          opt1 : String,
          opt2 : String,
          opt3 : String,
          opt4 : String,
          points : Number,
          Answer : String,
}],
    stanswer : [String],
    totalpoints: Number,
})
const assignment = mongoose.model("Assignment",AssignmentCreate)
const SubmissionSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'student' },
    assignmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Assignment' },
    answers: [String],
    score: Number,
    submittedAt: { type: Date, default: Date.now }
});
const Submission = mongoose.model("Submission", SubmissionSchema);

app.post("/register/student", async (req, res) => {
    const { userName, trade, email, password } = req.body
    const newUser = new student({ userName, trade, email, password })
    const result= await newUser.save()
    res.send(result)
})
app.post('/register/teacher',async(req,res)=>{
    const {username,email,password} = req.body
    const result = new teacher({username,email,password})
    const saved = await result.save()
    res.send(saved)
})
app.post("/login/student", async (req, res) => {
    const { email, password } = req.body
    const user = await student.findOne({ email, password })
    res.json(user)
})
app.post("/login/teacher", async (req, res) => {
    const { email, password } = req.body
    const user = await teacher.findOne({ email, password })
    if(!user){
        res.status(401).json({ message: "user not found" })
    }
    res.json(user)  
  })
  app.post("/create/assignment",async(req,res)=>{
    const {title,Questions} = req.body
    const newAss = new assignment({title,Questions})
    const result = await newAss.save()
    res.send(result)
  })     
//   app.get("/work/assignment",async(req,res)=>{
//     const result = await assignment.find()
//     if(result){
//         res.status(201).json({message:"assignment discoverd",data:result})
//     }

//   })    
  app.get("/do/assignment",async(req,res)=>{
    const result = await assignment.find()
    if(result && result.length > 0){
        res.status(201).json({message:"assignment discoverd",data:result})
    } else {
        res.status(404).json({message:"No assignments found"})
    }

  })  
  app.post("/submit/assignment", async (req, res) => {
    try {
        const { assignmentId, studentId, stanswer } = req.body;
        const exam = await assignment.findById(assignmentId);
        
        if (!exam) return res.status(404).json({ message: "Assignment not found" });

        let earnedPoints = 0;
        exam.Questions.forEach((q, index) => {
            if (stanswer[index] === q.Answer) {
                earnedPoints += q.points || 0;
            }
        });

        // Save as a new submission instead of updating the assignment
        const newSubmission = new Submission({
            studentId,
            assignmentId,
            answers: stanswer,
            score: earnedPoints
        });

        await newSubmission.save();
        res.status(200).json({ score: earnedPoints });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



 app.get("/getresults", async (req, res) => {
    try {
        // .populate helps you see the student name and assignment title instead of just IDs
        const result = await Submission.find()
            .populate('studentId', 'userName')
            .populate('assignmentId', 'title');
        res.status(200).json({ data: result });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

        app.get('/marking',async(req,res)=>{
            const mg =await assignment.find()
            if(mg){
                res.status(200).json({message:"marking found",data:mg})
            } else {
                res.status(404).json({message:"No marking found"})
            }
        })
        app.get("/getstudents",async(req,res)=>{
            const result = await student.find()
            if(result){
                res.status(200).json({message:"students found",data:result})
            } else {
                res.status(404).json({message:"No students found"})
            }
        })
        // Add a parameter to get scores for a specific student
app.get('/getstudent-scores/:studentId', async (req, res) => {
    try {
        const { studentId } = req.params;
        // Find all submissions by this student and bring in assignment details
        const results = await Submission.find({ studentId })
            .populate('assignmentId'); 
        
        res.status(200).json({ data: results });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(5000, () => {
    console.log("Server is running on port 5000")
})