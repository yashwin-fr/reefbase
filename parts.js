// ADD PARTS HERE. Copy a block, change it, save, refresh.
// Required: id (unique, no spaces), name, category, summary.
// Optional: brand, specs, uses, wiring, tips, image, links.
const CATEGORIES = ["Control system","Motors","Servos","Sensors","Vision","Power and wiring",
  "Structure","Motion and transmission","Wheels","Odometry","Fasteners and tools"];

const PARTS = [
 {id:"control-hub", name:"Control Hub", brand:"REV", category:"Control system",
  summary:"The robot's main computer. It runs your code on an Android system.",
  specs:{"Motor ports":"4","Servo ports":"6"},
  uses:["Running TeleOp and autonomous","Connecting motors, servos and sensors"],
  tips:["Use strain relief so cables don't pull out mid-match."]},
 {id:"expansion-hub", name:"Expansion Hub", brand:"REV", category:"Control system",
  summary:"Adds more ports when the Control Hub runs out.",
  specs:{"Motor ports":"4","Servo ports":"6"}},
 {id:"hd-hex-motor", name:"HD Hex Motor", brand:"REV", category:"Motors",
  summary:"A DC motor with a built-in encoder, usually paired with a gearbox.",
  specs:{"Encoder, at motor":"28 counts per revolution"},
  tips:["Multiply counts by your gear ratio to get counts at the output."]},
 {id:"through-bore-encoder", name:"Through Bore Encoder", brand:"REV", category:"Sensors",
  summary:"Measures how far a shaft has turned.",
  specs:{"Resolution":"8192 counts per revolution"},
  uses:["Odometry pods","Arm and lift position"]},
 {id:"mecanum-wheel", name:"Mecanum wheel", category:"Wheels",
  summary:"A wheel with angled rollers that lets a drivetrain strafe sideways.",
  uses:["Holonomic drivetrains"],
  tips:["Seen from above, the top rollers should form an X."]},
];
