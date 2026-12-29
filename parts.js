// ADD PARTS HERE. Put each part under its company. Copy a { } block and edit it.
// Needed: name, type. Optional: brand (for "Other brands"), summary, popular: true,
// new: true, image: "images/x.png", specs: {"Label": "value"}, uses: ["..."], tips: ["..."]
const PARTS = {

  "REV Robotics": [
    {
      name: "Control Hub",
      type: "Control system",
      summary: "The robot's main computer. It runs your code.",
      popular: true,
      specs: {"Motor ports": "4", "Servo ports": "6"},
    },
    {
      name: "Expansion Hub",
      type: "Control system",
      summary: "Adds more motor, servo and sensor ports.",
      popular: true,
      specs: {"Motor ports": "4", "Servo ports": "6"},
    },
    {
      name: "HD Hex Motor",
      type: "Motors",
      summary: "DC motor with a built-in encoder, used with a gearbox.",
      specs: {"Encoder, at motor": "28 counts per revolution"},
    },
    {
      name: "Core Hex Motor",
      type: "Motors",
      summary: "Compact geared motor for low-speed mechanisms.",
    },
    {
      name: "Smart Robot Servo",
      type: "Servos",
      summary: "Programmable servo for claws, arms and other small movements.",
    },
    {
      name: "Through Bore Encoder",
      type: "Sensors",
      summary: "Measures how far a shaft has turned.",
      popular: true,
      specs: {"Resolution": "8192 counts per revolution"},
    },
    {
      name: "Color Sensor V3",
      type: "Sensors",
      summary: "Detects color and short-range distance.",
    },
  ],

  "goBILDA": [
    {
      name: "Yellow Jacket Planetary Gear Motor",
      type: "Motors",
      summary: "Geared motor with encoder, sold in many speeds.",
      popular: true,
    },
    {
      name: "Pinpoint Odometry Computer",
      type: "Odometry",
      summary: "Combines odometry pod readings to track robot position.",
      popular: true,
    },
    {
      name: "U-Channel",
      type: "Structure",
      summary: "Aluminum channel used to build frames and supports.",
      popular: true,
    },
    {
      name: "Mecanum Wheels",
      type: "Wheels",
      summary: "Angled rollers let the robot strafe sideways.",
      popular: true,
    },
  ],

  "AndyMark": [
    {
      name: "NeveRest Gearmotor",
      type: "Motors",
      summary: "Geared DC motor with encoder.",
    },
  ],

  "Studica Robotics": [
    {
      name: "Maverick Gear Motor",
      type: "Motors",
      summary: "Geared DC motor with encoder.",
    },
  ],

  "TETRIX (Pitsco)": [
    {
      name: "TorqueNADO Motor",
      type: "Motors",
      summary: "Geared DC motor with encoder.",
    },
  ],

  "Other brands": [
    {
      name: "Axon MAX Servo",
      type: "Servos",
      summary: "Strong, fast servo used on arms and intakes.",
      popular: true,
      brand: "Axon",
    },
    {
      name: "Limelight 3A",
      type: "Vision",
      summary: "Camera that processes vision, such as AprilTags, on board.",
      popular: true,
      brand: "Limelight",
    },
    {
      name: "Optical Tracking Odometry Sensor",
      type: "Odometry",
      summary: "Tracks robot movement by watching the floor.",
      brand: "SparkFun",
    },
  ],
};