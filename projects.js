/*
  All project content lives here. index.html reads this list and builds
  the teaser cards and the full project pages from it.

  To add a project, copy one block, change the fields and add its images.

  Fields (all optional except slug, group, title, summary):
    slug       short id used in the page address, e.g. "scouthawk" -> #/p/scouthawk
    group      "robotics" or "engineering" (which pool the tile shows in)
    title      project name
    meta       one line of context: course, award, status
    summary    the teaser shown on the card (one or two sentences)
    overview   list of paragraphs for the project page
    highlights list of short bullet points
    languages  programming languages used (row hidden when empty)
    stack      tools, libraries, hardware (row hidden when empty)
    role       what you did (row hidden when empty)
    links      [{ label, url }]
    videos     [{ id, title }]  YouTube ids with a caption shown under each video (section hidden when empty)
    cover      card and page image, 16:10 works best
    gallery    [{ src, caption }]  images missing from the repo are skipped

  Images go in images/<slug>/ . cover.jpg is the cover; 1.jpg, 2.jpg, 3.jpg are the gallery.
  A project without a cover shows as a text-only card.
*/
window.PROJECTS = [

  {
    slug: "scouthawk",
    group: "robotics",
    title: "ScoutHawk: wildfire-detection UAV",
    meta: "Final-year graduation project",
    summary: "A drone that spots wildfires early and works out where the fire is on the map.",
    overview: [
      "ScoutHawk is an autonomous UAV built to catch wildfires early. A Jetson Orin Nano on board runs YOLO segmentation models that find fire and smoke in the live camera feed, and a PX4 flight controller flies the aircraft.",
      "The flight path comes from a wildfire susceptibility map that combines elevation, humidity and a vegetation fuel score. Points generated from the map form the route, and the drone follows it in PX4 autonomous flight mode while searching for smoke and fire through both its visual modalities, RGB and thermal.",
      "The drone carries an RGB camera and a FLIR Lepton thermal camera. I did a geometric calibration of each camera and a stereo calibration of the two together, so a fire found in the RGB image can be checked against the thermal image.",
      "Once a fire is detected in 2D, its position on the ground is worked out from the drone's GPS, the gimbal angle and a digital elevation model (DEM).",
      "The airframe follows the Holybro X500 V2 design, optimized for strength and to be 3D printable."
    ],
    highlights: [
      "Search path generated from a susceptibility map (elevation, humidity, vegetation fuel score), flown in PX4 autonomous mode",
      "Separate YOLO models trained for fire and for smoke",
      "Geometric calibration of both cameras, plus RGB–thermal stereo calibration",
      "Fire geolocation from 2D detections, GPS, gimbal angle and a DEM",
      "Holybro X500 V2 frame, optimized for strength and 3D printing",
      "Jetson connected to the flight controller over UART, with a live view from a laptop over Wi-Fi"
    ],
    languages: [],
    stack: ["YOLO", "NVIDIA Jetson Orin Nano", "PX4", "FLIR Lepton thermal camera", "OpenCV"],
    role: "",
    links: [],
    videos: [
      { id: "y-OodAR_TDw", title: "" },
      { id: "iDenloC1lyQ", title: "", short: true },
      { id: "7KssyTjtBko", title: "" },
      { id: "gB2ziBEpCSo", title: "", short: true },
      { id: "kg6gNEfZ_yA", title: "", short: true },
    ],
    cover: "images/scouthawk/cover.jpg",
    gallery: [
      { src: "images/scouthawk/1.jpg", caption: "" },
      { src: "images/scouthawk/2.jpg", caption: "" },
      { src: "images/scouthawk/3.jpg", caption: "" }
    ]
  },

  {
    slug: "mechabob",
    group: "robotics",
    title: "MechaBoB: RC excavator robot",
    meta: "1st place, ASME EFX",
    summary: "A fully custom RC excavator I designed from scratch in SolidWorks, 3D-printed and assembled at home, and drove with FlySky RC and FPV teleoperation.",
    overview: [
      "MechaBoB is an RC excavator built for the ASME IAM3D (eFx) R.O.V.E.R. competition, where our team placed first. It digs into sand and deposits the picked objects into a bucket.",
      "I designed the excavator from scratch in SolidWorks. It is driven by 4 brushed DC motors, with two 35 kg-rated servos for arm elevation and a timing-belt servo mechanism for bucket lift. The robot is built around an ESP32 with FlySky RC and FPV teleoperation. I 3D-printed and assembled the entire chassis and all mechanical components at home."
    ],
    highlights: [
      "Fully custom design in SolidWorks, from scratch",
      "4 brushed DC motors for driving",
      "Two 35 kg-rated servos for arm elevation, and a timing-belt servo mechanism for bucket lift",
      "ESP32 with FlySky RC and FPV teleoperation",
      "Entire chassis and mechanical components 3D-printed and assembled at home",
      "First place at the competition"
    ],
    languages: ["C++"],
    stack: ["SolidWorks", "ESP32", "ESP32-CAM", "FlySky RC", "Brushed DC motors", "Servos", "3D printing"],
    role: "Design, electronics and fabrication",
    links: [{ label: "Award credential", url: "https://credentials.asme.org/2fa573b9-3e71-4e05-b8ed-1bad8bd9b057" }],
    videos: [
      { id: "BjM6aclI7sY", title: "MechaBoB at competition", short: true },
      { id: "PXEo4sAmzzA", title: "MechaBoB", short: true },
    ],
    cover: "images/mechabob/cover.jpg",
    gallery: [
      { src: "images/mechabob/perspective.jpg", caption: "SolidWorks perspective view" },
      { src: "images/mechabob/1.jpg", caption: "" },
      { src: "images/mechabob/2.jpg", caption: "" },
      { src: "images/mechabob/3.jpg", caption: "" }
    ]
  },

  {
    slug: "visual-lidar-imu-odometry",
    group: "robotics",
    title: "Visual–LiDAR–IMU odometry",
    meta: "MEN540 final project",
    summary: "Monocular ORB visual odometry, with metric scale from LiDAR and heading from the IMU, checked against GNSS.",
    overview: [
      "A single camera can estimate how it moves but not how big the world is. This project fixes that by fusing three sensors: ORB-feature visual odometry from a monocular camera, a 3D LiDAR that supplies metric scale, and an IMU that supplies yaw.",
      "The result is a 6-DoF trajectory, which I validated against GNSS ground truth using absolute trajectory error (ATE)."
    ],
    highlights: [
      "Monocular ORB visual odometry with PnP + RANSAC pose estimation",
      "LiDAR-corrected metric scale",
      "IMU yaw fusion",
      "Evaluated against GNSS with ATE"
    ],
    languages: [],
    stack: ["ORB features", "PnP + RANSAC", "3D LiDAR", "IMU", "GNSS"],
    role: "",
    links: [],
    videos: [],
    cover: "images/visual-lidar-imu-odometry/cover.jpg",
    gallery: [
      { src: "images/visual-lidar-imu-odometry/1.jpg", caption: "" },
      { src: "images/visual-lidar-imu-odometry/2.jpg", caption: "" },
      { src: "images/visual-lidar-imu-odometry/3.jpg", caption: "" }
    ]
  },

  {
    slug: "maze-solving-robot",
    group: "robotics",
    title: "LiDAR maze-solving robot",
    meta: "MEN401 final project",
    summary: "A TurtleBot3 Burger that maps a Gazebo maze and solves it with its own A* planner.",
    overview: [
      "A TurtleBot3 Burger in a custom Gazebo maze. The robot maps the maze with ROS 2 SLAM Toolbox while it plans a route through it and follows that route, so mapping and planning run at the same time.",
      "The planner is a custom A* node I wrote, and the robot follows the path with a proportional controller. I tuned the Nav2 costmaps so the robot keeps a safe distance from the walls while still following a path out to the end goal."
    ],
    highlights: [
      "Mapping with ROS 2 SLAM Toolbox",
      "Tuned Nav2 costmaps",
      "Custom A* planner node",
      "Proportional path-tracking controller"
    ],
    languages: [],
    stack: ["ROS 2", "Nav2", "SLAM Toolbox", "Gazebo", "TurtleBot3 Burger"],
    role: "",
    links: [],
    videos: [
      { id: "ENnsvSlOV0c", title: "Gazebo simulation" },
      { id: "mkvzikY2zkE", title: "RViz view" },
    ],
    cover: "images/maze-solving-robot/cover.jpg",
    gallery: [
      { src: "images/maze-solving-robot/1.jpg", caption: "" },
      { src: "images/maze-solving-robot/2.jpg", caption: "" },
      { src: "images/maze-solving-robot/3.jpg", caption: "" }
    ]
  },

  {
    slug: "manipulator-pick-and-place",
    group: "robotics",
    title: "5-DOF manipulator pick-and-place",
    meta: "MEN540 milestone project",
    summary: "Inverse kinematics and smooth trajectories for a 5-DOF arm that sorts colored boxes.",
    overview: [
      "I modeled a 5-DOF spherical manipulator with Denavit–Hartenberg parameters and derived its inverse kinematics in closed form, all in Python using the Robotics Toolbox.",
      "Motion between poses uses quintic trajectories. The last link is kept pointing downward, and the planner steers clear of singularities: a check on the computed joint angles detects when one lands on a singular configuration and shifts it slightly away. In simulation, the arm sorts seven colored boxes."
    ],
    highlights: [
      "DH-based model of a 5-DOF spherical manipulator",
      "Closed-form inverse kinematics",
      "Quintic trajectories with singularity avoidance, with the last link kept pointing downward",
      "Simulated sorting of seven colored boxes"
    ],
    languages: ["Python"],
    stack: ["Robotics Toolbox for Python", "Denavit–Hartenberg model", "Inverse kinematics", "Trajectory planning"],
    role: "",
    links: [],
    videos: [
      { id: "NVeCFCItCz8", title: "Pick and place simulation" },
    ],
    cover: "images/manipulator-pick-and-place/cover.jpg",
    gallery: [
      { src: "images/manipulator-pick-and-place/1.jpg", caption: "Robotics Toolbox simulation: joint angles, end-effector position and the colored boxes" },
      { src: "images/manipulator-pick-and-place/2.jpg", caption: "" },
      { src: "images/manipulator-pick-and-place/3.jpg", caption: "" }
    ]
  },

  {
    slug: "trailer-truck-flow",
    group: "engineering",
    title: "2D flow simulation of a trailer truck",
    meta: "MEN321 Fluid Mechanics II",
    summary: "Potential flow simulation of air around a 2D trailer truck in MATLAB, checked against a CFD simulation in Ansys Fluent.",
    overview: [
      "I implemented a potential flow simulation of the air around a 2D trailer truck in MATLAB. The truck outline is traced with 494 points, each treated as a free vortex and combined with a uniform flow, and the ground is modeled with the method of images.",
      "My friend Joy Harb ran a CFD simulation in Ansys Fluent to check the results. Both show the stagnation point at the front, the recirculation at sharp corners and the turbulent wake that add to drag."
    ],
    highlights: [
      "Potential flow streamlines and velocity vectors in MATLAB",
      "Ansys Fluent CFD check, run by Joy Harb",
      "Fillets on sharp edges proposed to reduce recirculation and drag"
    ],
    languages: ["MATLAB"],
    stack: ["MATLAB", "Potential flow theory", "SolidWorks", "Ansys Fluent", "CFD"],
    role: "Potential flow simulation in MATLAB (CFD in Ansys by Joy Harb)",
    links: [],
    videos: [],
    cover: "images/trailer-truck-flow/cover.jpg",
    coverPos: "50% 100%",
    gallery: [
      { src: "images/trailer-truck-flow/4.jpg", caption: "2D sketch of the truck in SolidWorks, 21.8 m long" },
      { src: "images/trailer-truck-flow/1.jpg", caption: "Potential flow streamlines around the truck (MATLAB)" },
      { src: "images/trailer-truck-flow/2.jpg", caption: "Method of images: the truck mirrored about the ground" },
      { src: "images/trailer-truck-flow/3.jpg", caption: "Velocity vectors around the truck (MATLAB)" },
      { src: "images/trailer-truck-flow/5.jpg", caption: "Velocity magnitude contours (Ansys Fluent, by Joy Harb)" },
      { src: "images/trailer-truck-flow/6.jpg", caption: "Pressure contours (Ansys Fluent, by Joy Harb)" },
      { src: "images/trailer-truck-flow/7.jpg", caption: "Velocity streamlines and the wake behind the truck (Ansys Fluent, by Joy Harb)" },
      { src: "images/trailer-truck-flow/8.jpg", caption: "Mesh around the truck in the flow domain (Ansys Fluent, by Joy Harb)" }
    ]
  },

  {
    slug: "stirling-engine",
    group: "engineering",
    title: "Design and thermal analysis of a Stirling engine",
    meta: "MEN211, with Elie Kazzi and Joy Harb",
    summary: "A study of the Stirling engine with a SolidWorks assembly of a gamma-type engine and a Python analysis of its thermodynamic cycle.",
    overview: [
      "A team project on how a Stirling engine works and how to improve its efficiency. We modeled a gamma-type engine as a SolidWorks assembly.",
      "I developed a Python script that computes everything: the work, heat and thermal efficiency of the cycle, and its P-v and T-s diagrams."
    ],
    highlights: [
      "Gamma-type engine assembly in SolidWorks",
      "Python script computing the cycle and its thermal efficiency",
      "Ways to improve efficiency and future applications"
    ],
    languages: ["Python"],
    stack: ["SolidWorks", "Python", "Matplotlib", "Thermodynamic cycle analysis"],
    role: "",
    links: [],
    videos: [],
    cover: "images/stirling-engine/cover.jpg",
    gallery: [
      { src: "images/stirling-engine/2.jpg", caption: "Exploded view and bill of materials of the SolidWorks assembly" },
      { src: "images/stirling-engine/4.jpg", small: true, caption: "P-v diagram of the Stirling cycle from the Python script" },
      { src: "images/stirling-engine/5.jpg", small: true, caption: "T-s diagram of the cycle, with the four stages marked" },
      { src: "images/stirling-engine/6.jpg", small: true, caption: "Net work against the temperature difference" },
      { src: "images/stirling-engine/7.jpg", small: true, caption: "Thermal efficiency against the temperature ratio" }
    ]
  },

  {
    slug: "u-beam-heat-transfer",
    group: "engineering",
    title: "Heat transfer simulation of an inverted 2D U beam",
    meta: "MEN310 Heat Transfer, Spring 2025",
    summary: "Transient 2D heat transfer in an inverted U-shaped steel channel, solved in MATLAB and checked against an Ansys FEA simulation.",
    overview: [
      "I implemented a transient 2D heat transfer analysis of an inverted U-shaped AISI 304 stainless steel channel in MATLAB, when the exhaust gas inside suddenly rises from 20 \u00b0C to 180 \u00b0C. I solved it with an explicit finite difference method and an implicit one, using Gauss-Seidel iteration and matrix inversion.",
      "My friend Joy Harb ran an Ansys FEA simulation as the reference. The explicit and Gauss-Seidel results matched it closely, with heat concentrating at the inner corners, so the report recommends fins there. The matrix inversion result diverged at this node count."
    ],
    highlights: [
      "Explicit and implicit finite difference methods in MATLAB, using the channel's symmetry",
      "Ansys FEA reference run by Joy Harb",
      "Fins recommended at the inner corners"
    ],
    languages: ["MATLAB"],
    stack: ["MATLAB", "Finite difference method", "Ansys", "Finite element analysis"],
    role: "Numerical analysis in MATLAB (FEA in Ansys by Joy Harb)",
    links: [],
    videos: [],
    cover: "images/u-beam-heat-transfer/cover.jpg",
    gallery: [
      { src: "images/u-beam-heat-transfer/1.jpg", caption: "The channel: AISI 304 stainless steel, exhaust gas inside" },
      { src: "images/u-beam-heat-transfer/3.jpg", caption: "Temperature field with the explicit method (MATLAB)" },
      { src: "images/u-beam-heat-transfer/4.jpg", caption: "Temperature field with the implicit method, Gauss-Seidel (MATLAB)" },
      { src: "images/u-beam-heat-transfer/5.jpg", caption: "Matrix inversion result, which diverged at this node count (MATLAB)" },
      { src: "images/u-beam-heat-transfer/6.jpg", caption: "Temperature profile (Ansys, by Joy Harb)" },
      { src: "images/u-beam-heat-transfer/7.jpg", caption: "Heat flux profile (Ansys, by Joy Harb)" }
    ]
  },

  {
    slug: "tire-shredder",
    group: "engineering",
    title: "Design and analysis of a tire shredding machine",
    meta: "MEN437 Mechanical Engineering Design, Fall 2025, with Elie Tanios and Eliot Fadous",
    summary: "A dual shaft machine that shreds whole car tires, designed and analyzed in SolidWorks.",
    overview: [
      "A team project with Elie Tanios and Eliot Fadous: a dual shaft machine with 66 blades, geared down from an electric motor, that shreds a whole car tire into small pieces for recycling. We sized the blades, shafts, bearings, gears and fasteners against the shredding loads.",
      "The whole design was done in SolidWorks, including the 3D model, FEA and 2D drawings. The blades have a factor of safety of 15.8 against yielding and an infinite fatigue life."
    ],
    highlights: [
      "Dual shaft shredder with 66 blades, helical gears, tapered roller bearings and a steel frame",
      "Shredding forces, shaft torque and bearing reactions calculated",
      "Blade, shaft, gear and bolt safety factors checked, with blade and shaft FEA"
    ],
    languages: [],
    stack: ["SolidWorks", "FEA"],
    role: "",
    links: [],
    videos: [],
    cover: "images/tire-shredder/cover.jpg",
    gallery: [
      { src: "images/tire-shredder/1.jpg", caption: "The two blade shafts" },
      { src: "images/tire-shredder/2.jpg", caption: "Blades mounted on a shaft" },
      { src: "images/tire-shredder/3.jpg", caption: "Frame and hopper" },
      { src: "images/tire-shredder/4.jpg", caption: "Helical gear train" },
      { src: "images/tire-shredder/6.jpg", caption: "Blade profile with hexagonal bore" },
      { src: "images/tire-shredder/7.jpg", caption: "Blade FEA, minimum factor of safety 15.8" },
      { src: "images/tire-shredder/8.jpg", caption: "Torque on the shaft over one shredding cycle" },
      { src: "images/tire-shredder/5.jpg", caption: "FEA stress on the shaft" }
    ]
  },

  {
    slug: "uav-follow-me",
    group: "robotics",
    title: "UAV follow-me perception",
    meta: "",
    summary: "Tracking a person from a drone camera and estimating how far away they are.",
    overview: [
      "The perception side of a drone that follows a person. I benchmarked several YOLO backbones paired with ByteTrack and BoT-SORT trackers to see which combination follows a person most reliably, under the constraints of deployment on an edge device.",
      "For each tracked person, I eroded the YOLO segmentation masks further and sampled points inside them for depth. Depth came from Isaac Sim for the simulated dataset and from a depth camera for the RGBD people dataset. I used that depth to estimate the person's position relative to the camera.",
      "The position is smoothed in two stages: first by the mask extrapolation given by the EKF inside ByteTrack, then by a Hampel filter as post-processing. On the simulated dataset, estimates were checked against the ground-truth position in Isaac Sim, with an absolute trajectory error (ATE) of around 23 cm."
    ],
    highlights: [
      "YOLO backbones benchmarked with ByteTrack and BoT-SORT, under edge-device deployment constraints",
      "Per-person depth sampled from eroded segmentation masks (Isaac Sim depth, and a depth camera for the RGBD people dataset)",
      "Person position estimated relative to the camera",
      "EKF (ByteTrack) and Hampel-filter smoothing",
      "ATE of around 23 cm on the simulated dataset, against Isaac Sim ground truth"
    ],
    languages: [],
    stack: ["YOLO", "ByteTrack", "BoT-SORT", "Isaac Sim"],
    role: "",
    links: [],
    videos: [
      { id: "Jb7FjPPB8UU", title: "Segmentation and tracking" },
      { id: "8SOQxcLSAOk", title: "Depth sampling" },
      { id: "oClZy3ONmBI", title: "State estimation" },
    ],
    cover: "images/uav-follow-me/cover.jpg",
    coverPos: "25% 50%",
    gallery: [
      { src: "images/uav-follow-me/1.jpg", caption: "" },
      { src: "images/uav-follow-me/2.jpg", caption: "" },
      { src: "images/uav-follow-me/3.jpg", caption: "" }
    ]
  },

  {
    slug: "lidar-deskewing-calibration",
    group: "robotics",
    title: "Point cloud de-skewing and LiDAR ground calibration",
    meta: "",
    summary: "Correcting scan distortion with INS motion compensation, and calibrating a LiDAR to the ground plane with RANSAC.",
    overview: [
      "De-skewing: a LiDAR keeps moving while it scans, so each scan is distorted. I corrected this by applying motion compensation to the scans in the INS frame.",
      "Ground calibration: I calibrated a LiDAR with respect to the ground plane, which I estimated using RANSAC."
    ],
    highlights: [
      "Motion compensation of LiDAR scans in the INS frame",
      "Ground plane estimation with RANSAC",
      "LiDAR calibrated with respect to the ground plane"
    ],
    languages: ["C++"],
    stack: ["PCL", "INS", "RANSAC"],
    role: "",
    links: [],
    videos: [
      { id: "qreo4T8nYI8", title: "Ground plane estimation with RANSAC (plane in green, max 1000 iterations, epsilon = 20 cm)" },
      { id: "PDVK9z9T2PA", title: "RANSAC inliers and outliers (blue: points outside the initial bounding box, not used in RANSAC; red: RANSAC outliers; green: RANSAC inliers)" }
    ],
    cover: "images/lidar-deskewing-calibration/cover.jpg",
    gallery: [
      { src: "images/lidar-deskewing-calibration/3.jpg", w: 240, side: true, caption: "Raw point cloud" },
      { src: "images/lidar-deskewing-calibration/4.jpg", w: 240, side: true, caption: "De-skewed point cloud" },
      { src: "images/lidar-deskewing-calibration/1.jpg", caption: "LiDAR scan before calibration" },
      { src: "images/lidar-deskewing-calibration/2.jpg", caption: "LiDAR scan calibrated against the ground" }
    ]
  },

  {
    slug: "lidar-point-motion-classification",
    group: "robotics",
    title: "LiDAR point motion classification",
    meta: "",
    summary: "Classifying LiDAR points as static or dynamic on a moving vehicle, using INS data and DBSCAN clustering.",
    overview: [
      "I classified LiDAR point clouds into static and dynamic points on a moving vehicle dataset, using PCD scans and INS data, with a DBSCAN clustering step.",
      "Points that enter the scene for the first time start out unclassified (yellow), until there is enough evidence to decide whether they are static or dynamic. The scene is first clustered into around 40 clusters. These clusters are then matched between frames using the Wasserstein distance, which combines the distance between centroids with the covariance of each cluster, and the matching is solved with the Hungarian algorithm. Finally, an adaptive threshold that depends on how spread out each cluster is decides whether it is static or dynamic. An instructor guided this work."
    ],
    highlights: [
      "Static and dynamic point classification from PCD files and INS data",
      "DBSCAN clustering of the scene into around 40 clusters",
      "Cluster matching between frames with the Wasserstein distance (centroid and covariance) and the Hungarian algorithm",
      "Adaptive, spread-dependent threshold to decide static versus dynamic",
      "New points held as unclassified until they can be labelled"
    ],
    languages: ["C++"],
    stack: ["PCL", "INS", "DBSCAN", "Hungarian algorithm"],
    role: "",
    links: [],
    videos: [
      { id: "fkOU_3jzlJY", title: "DBSCAN clustering of the scene into about 40 objects (clustered point clouds)" },
      { id: "yd3i_sZc9VQ", title: "Labelled point cloud (red: dynamic, grey: static with the ground filtered out, yellow: unlabelled or new)" }
    ],
    cover: "images/lidar-point-motion-classification/cover.jpg",
    gallery: [
      { src: "images/lidar-point-motion-classification/1.jpg", caption: "" },
      { src: "images/lidar-point-motion-classification/2.jpg", caption: "" },
      { src: "images/lidar-point-motion-classification/3.jpg", caption: "" }
    ]
  },

  {
    slug: "alu-8bit",
    group: "engineering",
    title: "8-bit ALU design in VHDL",
    meta: "Solo project",
    summary: "An 8-bit arithmetic logic unit (ALU) designed in VHDL with Quartus.",
    overview: [
      "I designed an 8-bit arithmetic logic unit (ALU) in VHDL and built it in Quartus."
    ],
    highlights: [],
    languages: ["VHDL"],
    stack: ["Quartus"],
    role: "Solo: design and implementation in VHDL",
    links: [],
    videos: [],
    cover: "",
    gallery: []
  },

  {
    slug: "nerf-house-reconstruction",
    group: "robotics",
    title: "3D reconstruction of my house using NeRF",
    meta: "In progress",
    summary: "A 3D reconstruction of my house with a neural radiance field (NeRF), written in PyTorch and trained on photos I captured with my own camera.",
    overview: [
      "A 3D reconstruction of my house using a neural radiance field (NeRF). I'm writing the NeRF from scratch in PyTorch and training it on photos of the house that I capture myself with a real camera.",
      "I'm writing all of the code myself so that I understand every step of how a NeRF turns photos into a 3D scene."
    ],
    highlights: [],
    languages: ["Python"],
    stack: ["PyTorch", "NeRF", "3D reconstruction"],
    role: "Solo project",
    links: [],
    videos: [],
    cover: "images/nerf-house-reconstruction/cover.jpg",
    gallery: [
      { src: "images/nerf-house-reconstruction/1.jpg", caption: "" },
      { src: "images/nerf-house-reconstruction/2.jpg", caption: "" },
      { src: "images/nerf-house-reconstruction/3.jpg", caption: "" }
    ]
  },

  {
    slug: "faculty-3d-mapping",
    group: "robotics",
    title: "Mapping the engineering faculty with TurtleBot 4 and AprilTags",
    meta: "MEN581 Robot Perception final project",
    summary: "A TurtleBot 4 that maps the faculty of engineering with RTAB-Map, using AprilTags placed along the route for loop closure.",
    overview: [
      "The final project of the MEN581 Robot Perception course: mapping the engineering faculty with a TurtleBot 4 and AprilTags. We used RTAB-Map, and a second RPLIDAR A2 mounted vertically on the robot lets the scans be turned into a 3D point cloud of the building.",
      "Eight AprilTags were placed across the faculty, with their poses measured relative to the robot's starting pose. The robot drove the route twice, once with AprilTag loop closure and once without, to compare the drift. In the demo video, the 2D map built without AprilTag correction shows a small drift.",
      "I designed and 3D-printed the vertical mount that holds the second lidar."
    ],
    highlights: [
      "RTAB-Map running on a laptop connected to the TurtleBot 4",
      "Eight AprilTags with poses measured relative to the robot's starting pose",
      "AprilTag loop closure for drift correction, compared against a run without it",
      "Final 3D point cloud reconstruction of the faculty",
      "Custom 3D-printed vertical mount for the RPLIDAR A2"
    ],
    languages: [],
    stack: ["ROS 2", "RTAB-Map", "TurtleBot 4", "RPLIDAR A2", "AprilTags"],
    role: "Ran RTAB-Map on a laptop connected to the TurtleBot 4, and designed and 3D-printed the lidar mount",
    links: [],
    videos: [
      { id: "32gYOYpYXik", title: "Mapping the Engineering Faculty Using TurtleBot 4 and AprilTags (MEN581 Robot Perception final project)" }
    ],
    cover: "images/faculty-3d-mapping/cover.jpg",
    gallery: []
  },

  {
    slug: "prosthetic-hand",
    group: "engineering",
    title: "Prosthetic hand",
    meta: "",
    summary: "A prosthetic hand designed in SolidWorks, with spherical joints where the fingers meet the palm.",
    overview: [
      "A prosthetic hand I designed myself in SolidWorks. Each finger has five degrees of freedom, with a spherical joint where the finger meets the palm."
    ],
    highlights: [],
    languages: [],
    stack: ["SolidWorks"],
    role: "Solo project",
    links: [],
    videos: [
      { id: "Ows8K7F6LXw", title: "" },
      { id: "Oz2JSulIKVw", title: "" },
    ],
    cover: "images/prosthetic-hand/cover.jpg",
    coverPos: "50% 20%",
    gallery: [
      { src: "images/prosthetic-hand/1.jpg", caption: "" },
      { src: "images/prosthetic-hand/2.jpg", caption: "" },
      { src: "images/prosthetic-hand/3.jpg", caption: "" }
    ]
  }

];
