// Hobby Recommendations Database and Logic

const HOBBY_DATABASE = {
    Happy: {
        15: {
            indoor: [
                {
                    name: "Quick Sketching",
                    difficulty: "easy",
                    materials: ["Paper", "Pencil or pen"],
                    instructions: [
                        "Find a comfortable spot with good lighting",
                        "Choose a simple subject (a cup, plant, or view from window)",
                        "Set a timer for 15 minutes",
                        "Start sketching without worrying about perfection",
                        "Focus on capturing the basic shapes and forms",
                        "Add simple shading if time permits"
                    ]
                },
                {
                    name: "Mindful Journaling",
                    difficulty: "easy",
                    materials: ["Notebook", "Pen"],
                    instructions: [
                        "Find a quiet space",
                        "Write down three things you're grateful for",
                        "Reflect on a positive moment from today",
                        "Set a small intention for the rest of the day",
                        "Close with a positive affirmation"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Nature Walk",
                    difficulty: "easy",
                    materials: ["Comfortable shoes"],
                    instructions: [
                        "Step outside your door",
                        "Walk at a comfortable pace",
                        "Notice three things you see, hear, and feel",
                        "Take deep breaths of fresh air",
                        "Return feeling refreshed"
                    ]
                }
            ]
        },
        30: {
            indoor: [
                {
                    name: "Origami Creation",
                    difficulty: "medium",
                    materials: ["Origami paper or square paper", "Instructions (online or book)"],
                    instructions: [
                        "Choose a simple origami design (crane, boat, or flower)",
                        "Find a flat surface to work on",
                        "Follow step-by-step instructions carefully",
                        "Take your time with each fold",
                        "Enjoy the meditative process",
                        "Display your finished creation"
                    ]
                },
                {
                    name: "Quick Recipe Experiment",
                    difficulty: "medium",
                    materials: ["Basic ingredients", "Cooking utensils"],
                    instructions: [
                        "Choose a simple recipe you've never tried",
                        "Gather all ingredients",
                        "Follow the recipe step by step",
                        "Taste and adjust seasonings",
                        "Enjoy your creation"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Photography Walk",
                    difficulty: "easy",
                    materials: ["Smartphone or camera"],
                    instructions: [
                        "Head to a nearby park or interesting area",
                        "Look for interesting patterns, colors, or compositions",
                        "Take photos from different angles",
                        "Experiment with lighting and perspectives",
                        "Review and appreciate your captures"
                    ]
                }
            ]
        },
        60: {
            indoor: [
                {
                    name: "Watercolor Painting",
                    difficulty: "medium",
                    materials: ["Watercolor paints", "Watercolor paper", "Brushes", "Water container", "Palette"],
                    instructions: [
                        "Set up your workspace with all materials",
                        "Choose a simple subject or reference image",
                        "Sketch lightly with pencil if needed",
                        "Start with light washes of color",
                        "Build up layers gradually",
                        "Let each layer dry before adding details",
                        "Add final touches and highlights"
                    ]
                },
                {
                    name: "Learn a New Skill Online",
                    difficulty: "medium",
                    materials: ["Computer or tablet", "Internet connection"],
                    instructions: [
                        "Choose a skill you want to learn (language, coding, design)",
                        "Find a quality tutorial or course",
                        "Set up your learning environment",
                        "Follow along actively, taking notes",
                        "Practice what you learn immediately",
                        "Review key concepts"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Gardening Session",
                    difficulty: "medium",
                    materials: ["Seeds or plants", "Soil", "Pots or garden space", "Watering can"],
                    instructions: [
                        "Choose what you want to plant",
                        "Prepare the soil or pot",
                        "Plant seeds or seedlings",
                        "Water appropriately",
                        "Label your plants",
                        "Clean up and organize your space"
                    ]
                }
            ]
        },
        120: {
            indoor: [
                {
                    name: "Complete Art Project",
                    difficulty: "hard",
                    materials: ["Art supplies of choice", "Reference materials", "Workspace"],
                    instructions: [
                        "Plan your project concept",
                        "Gather all necessary materials",
                        "Set up your workspace",
                        "Create initial sketches or outlines",
                        "Work through your project systematically",
                        "Take breaks to maintain focus",
                        "Add finishing touches",
                        "Reflect on your completed work"
                    ]
                },
                {
                    name: "Build Something",
                    difficulty: "hard",
                    materials: ["Materials for your project", "Tools", "Safety equipment"],
                    instructions: [
                        "Choose a building project (furniture, model, craft)",
                        "Gather all materials and tools",
                        "Read instructions or plan carefully",
                        "Work step by step, checking measurements",
                        "Assemble components carefully",
                        "Test and adjust as needed",
                        "Finish with sanding, painting, or detailing"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Hiking Adventure",
                    difficulty: "medium",
                    materials: ["Comfortable hiking shoes", "Water bottle", "Snacks", "Weather-appropriate clothing"],
                    instructions: [
                        "Choose a trail suitable for your fitness level",
                        "Check weather conditions",
                        "Pack essentials (water, snacks, phone)",
                        "Start your hike at a comfortable pace",
                        "Take breaks to enjoy the scenery",
                        "Stay hydrated throughout",
                        "Return safely and stretch"
                    ]
                }
            ]
        }
    },
    Stressed: {
        15: {
            indoor: [
                {
                    name: "Guided Meditation",
                    difficulty: "easy",
                    materials: ["Quiet space", "Meditation app or audio"],
                    instructions: [
                        "Find a quiet, comfortable space",
                        "Sit or lie down comfortably",
                        "Close your eyes and take deep breaths",
                        "Follow a 10-minute guided meditation",
                        "Focus on your breathing",
                        "Gradually return to awareness"
                    ]
                },
                {
                    name: "Progressive Muscle Relaxation",
                    difficulty: "easy",
                    materials: ["Quiet space"],
                    instructions: [
                        "Find a comfortable position",
                        "Start with your toes, tense for 5 seconds, then release",
                        "Move up through each muscle group",
                        "Focus on the contrast between tension and relaxation",
                        "Breathe deeply throughout",
                        "End with full body relaxation"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Mindful Walking",
                    difficulty: "easy",
                    materials: ["Comfortable shoes"],
                    instructions: [
                        "Step outside to a quiet area",
                        "Walk slowly and deliberately",
                        "Focus on each step and your breath",
                        "Notice your surroundings without judgment",
                        "Return feeling calmer"
                    ]
                }
            ]
        },
        30: {
            indoor: [
                {
                    name: "Yoga Session",
                    difficulty: "medium",
                    materials: ["Yoga mat", "Comfortable clothing", "Optional: yoga video"],
                    instructions: [
                        "Set up your mat in a quiet space",
                        "Start with gentle warm-up stretches",
                        "Follow a beginner-friendly yoga sequence",
                        "Focus on your breath with each movement",
                        "End with a few minutes of relaxation",
                        "Take time to rest in savasana"
                    ]
                },
                {
                    name: "Aromatherapy & Reading",
                    difficulty: "easy",
                    materials: ["Essential oils or candles", "A good book"],
                    instructions: [
                        "Create a calming atmosphere with scents",
                        "Choose a comfortable reading spot",
                        "Select an engaging but not stressful book",
                        "Read for 20-25 minutes",
                        "Take breaks to breathe and relax"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Nature Meditation",
                    difficulty: "easy",
                    materials: ["Quiet outdoor space"],
                    instructions: [
                        "Find a peaceful outdoor spot",
                        "Sit comfortably",
                        "Close your eyes and listen to nature sounds",
                        "Breathe deeply and slowly",
                        "Open your eyes and observe nature mindfully",
                        "Return feeling refreshed"
                    ]
                }
            ]
        },
        60: {
            indoor: [
                {
                    name: "Therapeutic Art Session",
                    difficulty: "medium",
                    materials: ["Art supplies", "Paper or canvas", "Calming music"],
                    instructions: [
                        "Set up a peaceful workspace",
                        "Put on calming background music",
                        "Choose colors that feel soothing",
                        "Create abstract art without pressure",
                        "Focus on the process, not the outcome",
                        "Allow yourself to express emotions through art",
                        "Reflect on the experience"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Gentle Nature Walk",
                    difficulty: "easy",
                    materials: ["Comfortable walking shoes", "Water"],
                    instructions: [
                        "Choose a peaceful natural setting",
                        "Walk at a very slow, relaxed pace",
                        "Stop frequently to observe and breathe",
                        "Find a spot to sit and meditate",
                        "Practice mindfulness throughout",
                        "Return home feeling centered"
                    ]
                }
            ]
        },
        120: {
            indoor: [
                {
                    name: "Spa Day at Home",
                    difficulty: "easy",
                    materials: ["Face masks", "Bath products", "Essential oils", "Soft music"],
                    instructions: [
                        "Prepare your bathroom or relaxation space",
                        "Start with a warm bath or shower",
                        "Apply a face mask",
                        "Do gentle stretching or yoga",
                        "Give yourself a hand or foot massage",
                        "Listen to calming music",
                        "End with meditation or quiet reflection"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Peaceful Nature Retreat",
                    difficulty: "easy",
                    materials: ["Comfortable clothing", "Water", "Snacks", "Journal"],
                    instructions: [
                        "Visit a quiet park or natural area",
                        "Find a comfortable spot to sit",
                        "Spend time journaling your thoughts",
                        "Take a gentle walk",
                        "Practice meditation in nature",
                        "Enjoy a quiet picnic",
                        "Return feeling rejuvenated"
                    ]
                }
            ]
        }
    },
    Bored: {
        15: {
            indoor: [
                {
                    name: "Quick Puzzle",
                    difficulty: "easy",
                    materials: ["Puzzle book or app", "Pen"],
                    instructions: [
                        "Choose a puzzle type (crossword, sudoku, word search)",
                        "Set a timer for 15 minutes",
                        "Work through the puzzle",
                        "Challenge yourself but have fun"
                    ]
                },
                {
                    name: "Learn a Magic Trick",
                    difficulty: "medium",
                    materials: ["Household items", "Online tutorial"],
                    instructions: [
                        "Find a simple magic trick tutorial",
                        "Gather required items",
                        "Practice the trick step by step",
                        "Try it on yourself in a mirror",
                        "Perfect the presentation"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Explore Your Neighborhood",
                    difficulty: "easy",
                    materials: ["Comfortable shoes"],
                    instructions: [
                        "Walk in a direction you don't usually go",
                        "Notice new details and places",
                        "Take photos of interesting things",
                        "Return with new discoveries"
                    ]
                }
            ]
        },
        30: {
            indoor: [
                {
                    name: "Learn a New Language",
                    difficulty: "medium",
                    materials: ["Language learning app", "Notebook"],
                    instructions: [
                        "Choose a language you're interested in",
                        "Download a language learning app",
                        "Complete a beginner lesson",
                        "Practice pronunciation",
                        "Write down new words",
                        "Try using phrases in context"
                    ]
                },
                {
                    name: "DIY Craft Project",
                    difficulty: "medium",
                    materials: ["Craft supplies", "Instructions"],
                    instructions: [
                        "Choose a simple craft project",
                        "Gather all materials",
                        "Follow instructions step by step",
                        "Get creative with colors and details",
                        "Enjoy your finished creation"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Urban Exploration",
                    difficulty: "easy",
                    materials: ["Camera or phone", "Comfortable shoes"],
                    instructions: [
                        "Choose an area you haven't explored",
                        "Walk and observe architecture and details",
                        "Take photos of interesting sights",
                        "Visit a new café or shop",
                        "Document your discoveries"
                    ]
                }
            ]
        },
        60: {
            indoor: [
                {
                    name: "Start a New Hobby",
                    difficulty: "medium",
                    materials: ["Materials for chosen hobby", "Learning resources"],
                    instructions: [
                        "Research hobbies that interest you",
                        "Choose one to start",
                        "Gather basic materials",
                        "Find tutorials or guides",
                        "Practice the basics",
                        "Set goals for improvement"
                    ]
                },
                {
                    name: "Build a Model",
                    difficulty: "medium",
                    materials: ["Model kit", "Tools", "Glue"],
                    instructions: [
                        "Choose a model kit",
                        "Read instructions carefully",
                        "Organize pieces",
                        "Assemble step by step",
                        "Take your time with details",
                        "Display your finished model"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Geocaching Adventure",
                    difficulty: "medium",
                    materials: ["Smartphone with geocaching app", "GPS"],
                    instructions: [
                        "Download a geocaching app",
                        "Find nearby caches",
                        "Navigate to the location",
                        "Search for the cache",
                        "Sign the logbook",
                        "Return cache and log your find"
                    ]
                }
            ]
        },
        120: {
            indoor: [
                {
                    name: "Master a New Skill",
                    difficulty: "hard",
                    materials: ["Learning resources", "Practice materials"],
                    instructions: [
                        "Choose a skill to master (instrument, coding, cooking)",
                        "Set up learning environment",
                        "Follow structured lessons",
                        "Practice actively",
                        "Take notes and review",
                        "Apply what you learn",
                        "Reflect on progress"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Adventure Day",
                    difficulty: "medium",
                    materials: ["Adventure gear", "Water", "Snacks"],
                    instructions: [
                        "Plan an adventure (hiking, biking, exploring)",
                        "Pack necessary supplies",
                        "Start your adventure",
                        "Explore new areas",
                        "Take breaks to enjoy the experience",
                        "Document your journey",
                        "Return with stories to tell"
                    ]
                }
            ]
        }
    },
    Energetic: {
        15: {
            indoor: [
                {
                    name: "Quick Workout",
                    difficulty: "medium",
                    materials: ["Workout space", "Optional: mat"],
                    instructions: [
                        "Warm up with jumping jacks",
                        "Do 3 sets of push-ups",
                        "Perform squats and lunges",
                        "Add planks and core exercises",
                        "Cool down with stretching"
                    ]
                },
                {
                    name: "Dance Party",
                    difficulty: "easy",
                    materials: ["Music player", "Space to move"],
                    instructions: [
                        "Put on energetic music",
                        "Clear space for dancing",
                        "Move freely to the beat",
                        "Try new dance moves",
                        "Enjoy the energy boost"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Quick Run",
                    difficulty: "medium",
                    materials: ["Running shoes", "Comfortable clothes"],
                    instructions: [
                        "Warm up with light walking",
                        "Start running at comfortable pace",
                        "Maintain steady rhythm",
                        "Cool down with walking",
                        "Stretch when finished"
                    ]
                }
            ]
        },
        30: {
            indoor: [
                {
                    name: "Full Body Workout",
                    difficulty: "hard",
                    materials: ["Workout space", "Optional: weights or resistance bands"],
                    instructions: [
                        "Warm up for 5 minutes",
                        "Upper body exercises (push-ups, planks)",
                        "Lower body exercises (squats, lunges)",
                        "Core workout",
                        "Cardio intervals",
                        "Cool down and stretch"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Bike Ride",
                    difficulty: "medium",
                    materials: ["Bicycle", "Helmet", "Water"],
                    instructions: [
                        "Check your bike",
                        "Plan your route",
                        "Start riding at comfortable pace",
                        "Enjoy the scenery",
                        "Take breaks as needed",
                        "Return safely"
                    ]
                }
            ]
        },
        60: {
            indoor: [
                {
                    name: "Intense Workout Session",
                    difficulty: "hard",
                    materials: ["Workout equipment", "Water", "Towel"],
                    instructions: [
                        "Warm up thoroughly",
                        "High-intensity interval training",
                        "Strength training exercises",
                        "Cardio bursts",
                        "Core strengthening",
                        "Cool down and stretch",
                        "Hydrate and recover"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Active Sports",
                    difficulty: "hard",
                    materials: ["Sports equipment", "Appropriate clothing"],
                    instructions: [
                        "Choose a sport (basketball, tennis, soccer)",
                        "Warm up properly",
                        "Play or practice actively",
                        "Stay hydrated",
                        "Cool down after",
                        "Stretch to prevent injury"
                    ]
                }
            ]
        },
        120: {
            indoor: [
                {
                    name: "Full Fitness Challenge",
                    difficulty: "hard",
                    materials: ["Full workout equipment", "Water", "Towel"],
                    instructions: [
                        "Plan a comprehensive workout",
                        "Warm up for 10 minutes",
                        "Strength training circuit",
                        "Cardio intervals",
                        "Flexibility and mobility work",
                        "Core challenge",
                        "Cool down and recovery",
                        "Reflect on your achievement"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Adventure Sports",
                    difficulty: "hard",
                    materials: ["Sports equipment", "Safety gear", "Water"],
                    instructions: [
                        "Choose an adventure activity",
                        "Check all equipment",
                        "Warm up properly",
                        "Engage in the activity",
                        "Take breaks to hydrate",
                        "Push your limits safely",
                        "Cool down and recover"
                    ]
                }
            ]
        }
    },
    Calm: {
        15: {
            indoor: [
                {
                    name: "Tea Ceremony",
                    difficulty: "easy",
                    materials: ["Tea", "Teapot or mug", "Quiet space"],
                    instructions: [
                        "Choose a calming tea",
                        "Heat water to proper temperature",
                        "Prepare tea mindfully",
                        "Sit in a peaceful spot",
                        "Sip slowly and savor",
                        "Focus on the moment"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Gentle Stroll",
                    difficulty: "easy",
                    materials: ["Comfortable shoes"],
                    instructions: [
                        "Walk at a very slow pace",
                        "Breathe deeply",
                        "Notice your surroundings",
                        "Stay present in the moment"
                    ]
                }
            ]
        },
        30: {
            indoor: [
                {
                    name: "Gentle Yoga",
                    difficulty: "easy",
                    materials: ["Yoga mat", "Comfortable clothing"],
                    instructions: [
                        "Set up in a quiet space",
                        "Begin with breathing exercises",
                        "Flow through gentle poses",
                        "Hold poses comfortably",
                        "End with relaxation",
                        "Rest in savasana"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Nature Observation",
                    difficulty: "easy",
                    materials: ["Comfortable seating"],
                    instructions: [
                        "Find a peaceful outdoor spot",
                        "Sit comfortably",
                        "Observe nature quietly",
                        "Listen to natural sounds",
                        "Breathe deeply",
                        "Stay present and calm"
                    ]
                }
            ]
        },
        60: {
            indoor: [
                {
                    name: "Meditation & Reflection",
                    difficulty: "easy",
                    materials: ["Quiet space", "Optional: meditation cushion"],
                    instructions: [
                        "Create a peaceful environment",
                        "Sit comfortably",
                        "Begin with breathing meditation",
                        "Practice mindfulness",
                        "Reflect on your thoughts",
                        "End with gratitude practice"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Peaceful Nature Time",
                    difficulty: "easy",
                    materials: ["Comfortable clothing", "Optional: journal"],
                    instructions: [
                        "Visit a tranquil natural setting",
                        "Find a comfortable spot",
                        "Sit or lie down",
                        "Practice mindfulness",
                        "Journal thoughts if desired",
                        "Return feeling peaceful"
                    ]
                }
            ]
        },
        120: {
            indoor: [
                {
                    name: "Deep Relaxation Day",
                    difficulty: "easy",
                    materials: ["Relaxation supplies", "Calming music"],
                    instructions: [
                        "Create a serene environment",
                        "Practice extended meditation",
                        "Do gentle stretching",
                        "Read calming literature",
                        "Practice deep breathing",
                        "Enjoy quiet reflection",
                        "End feeling completely relaxed"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Nature Retreat",
                    difficulty: "easy",
                    materials: ["Comfortable items", "Journal", "Water"],
                    instructions: [
                        "Visit a peaceful natural location",
                        "Spend time in quiet observation",
                        "Practice meditation in nature",
                        "Take gentle walks",
                        "Journal your thoughts",
                        "Enjoy complete tranquility"
                    ]
                }
            ]
        }
    },
    Creative: {
        15: {
            indoor: [
                {
                    name: "Quick Doodle Session",
                    difficulty: "easy",
                    materials: ["Paper", "Pen or pencil"],
                    instructions: [
                        "Grab paper and drawing tool",
                        "Start doodling freely",
                        "Let your hand move without thinking",
                        "Fill the page with patterns",
                        "Enjoy the creative flow"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Nature Sketching",
                    difficulty: "easy",
                    materials: ["Sketchbook", "Pencil"],
                    instructions: [
                        "Find an interesting subject",
                        "Quickly sketch the basic shapes",
                        "Add details and shading",
                        "Capture the essence"
                    ]
                }
            ]
        },
        30: {
            indoor: [
                {
                    name: "Creative Writing",
                    difficulty: "medium",
                    materials: ["Notebook", "Pen", "Optional: prompts"],
                    instructions: [
                        "Choose a writing prompt or topic",
                        "Set a timer for 25 minutes",
                        "Write continuously without editing",
                        "Let your creativity flow",
                        "Read and appreciate what you created"
                    ]
                },
                {
                    name: "Collage Making",
                    difficulty: "medium",
                    materials: ["Magazines or images", "Glue", "Paper or canvas"],
                    instructions: [
                        "Gather images and materials",
                        "Choose a theme or go abstract",
                        "Arrange images on your surface",
                        "Glue pieces in place",
                        "Add final touches"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Photography Challenge",
                    difficulty: "medium",
                    materials: ["Camera or smartphone"],
                    instructions: [
                        "Choose a photography theme",
                        "Explore your surroundings",
                        "Take photos from unique angles",
                        "Experiment with composition",
                        "Review and select favorites"
                    ]
                }
            ]
        },
        60: {
            indoor: [
                {
                    name: "Art Project",
                    difficulty: "medium",
                    materials: ["Art supplies", "Canvas or paper"],
                    instructions: [
                        "Choose your medium and subject",
                        "Set up your workspace",
                        "Plan your composition",
                        "Start creating",
                        "Work through your project",
                        "Add details and finishing touches",
                        "Step back and appreciate your work"
                    ]
                },
                {
                    name: "Music Creation",
                    difficulty: "hard",
                    materials: ["Instrument or music software", "Recording device"],
                    instructions: [
                        "Set up your music space",
                        "Experiment with sounds or chords",
                        "Develop a melody or rhythm",
                        "Record your creation",
                        "Refine and edit",
                        "Enjoy your musical piece"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Land Art Creation",
                    difficulty: "medium",
                    materials: ["Natural materials", "Camera"],
                    instructions: [
                        "Find a suitable outdoor location",
                        "Gather natural materials",
                        "Create an art installation",
                        "Photograph your creation",
                        "Leave no trace (if temporary)"
                    ]
                }
            ]
        },
        120: {
            indoor: [
                {
                    name: "Complete Creative Project",
                    difficulty: "hard",
                    materials: ["Full art supplies", "Workspace"],
                    instructions: [
                        "Plan your creative project",
                        "Gather all materials",
                        "Set up dedicated workspace",
                        "Begin creating",
                        "Work through all stages",
                        "Take breaks to maintain perspective",
                        "Add final details",
                        "Present or display your work"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Creative Photography Expedition",
                    difficulty: "medium",
                    materials: ["Camera", "Extra batteries", "Water"],
                    instructions: [
                        "Plan your photography route",
                        "Pack necessary equipment",
                        "Explore different locations",
                        "Take photos with creative intent",
                        "Experiment with techniques",
                        "Review and edit photos",
                        "Create a portfolio of favorites"
                    ]
                }
            ]
        }
    },
    Social: {
        15: {
            indoor: [
                {
                    name: "Quick Call to Friend",
                    difficulty: "easy",
                    materials: ["Phone"],
                    instructions: [
                        "Reach out to a friend or family member",
                        "Have a meaningful conversation",
                        "Share updates and listen",
                        "Plan to connect again soon"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Neighbor Chat",
                    difficulty: "easy",
                    materials: ["None"],
                    instructions: [
                        "Step outside",
                        "Greet neighbors you see",
                        "Have a friendly conversation",
                        "Build community connections"
                    ]
                }
            ]
        },
        30: {
            indoor: [
                {
                    name: "Virtual Game Night",
                    difficulty: "easy",
                    materials: ["Device", "Online game platform"],
                    instructions: [
                        "Invite friends to join online",
                        "Choose a game everyone enjoys",
                        "Set up the game session",
                        "Play and have fun together",
                        "Chat and socialize while playing"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Park Meetup",
                    difficulty: "easy",
                    materials: ["Water", "Optional: snacks"],
                    instructions: [
                        "Invite friends to meet at a park",
                        "Bring water and snacks",
                        "Enjoy conversation and activities",
                        "Play games or just chat",
                        "Strengthen friendships"
                    ]
                }
            ]
        },
        60: {
            indoor: [
                {
                    name: "Cooking Together",
                    difficulty: "medium",
                    materials: ["Ingredients", "Cooking equipment"],
                    instructions: [
                        "Invite someone to cook with you",
                        "Choose a recipe together",
                        "Gather ingredients",
                        "Cook collaboratively",
                        "Enjoy the meal together",
                        "Share the experience"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Group Activity",
                    difficulty: "medium",
                    materials: ["Activity-specific items"],
                    instructions: [
                        "Organize a group activity",
                        "Invite friends to join",
                        "Prepare necessary items",
                        "Engage in the activity together",
                        "Enjoy social interaction",
                        "Plan next gathering"
                    ]
                }
            ]
        },
        120: {
            indoor: [
                {
                    name: "Host a Gathering",
                    difficulty: "medium",
                    materials: ["Food and drinks", "Entertainment"],
                    instructions: [
                        "Plan your gathering",
                        "Invite friends and family",
                        "Prepare food and space",
                        "Welcome guests",
                        "Facilitate activities and conversation",
                        "Enjoy the social connection",
                        "Thank everyone for coming"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Group Adventure",
                    difficulty: "medium",
                    materials: ["Adventure gear", "Group supplies"],
                    instructions: [
                        "Plan an outdoor group activity",
                        "Invite friends to join",
                        "Prepare all necessary items",
                        "Meet at designated location",
                        "Enjoy the adventure together",
                        "Create shared memories",
                        "Plan future adventures"
                    ]
                }
            ]
        }
    },
    Reflective: {
        15: {
            indoor: [
                {
                    name: "Quick Reflection",
                    difficulty: "easy",
                    materials: ["Journal", "Pen"],
                    instructions: [
                        "Find a quiet space",
                        "Write about your current thoughts",
                        "Reflect on recent experiences",
                        "Note insights or realizations",
                        "Close with gratitude"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Contemplative Walk",
                    difficulty: "easy",
                    materials: ["Comfortable shoes"],
                    instructions: [
                        "Walk slowly in a quiet area",
                        "Reflect on your thoughts",
                        "Observe without judgment",
                        "Process your feelings",
                        "Return with clarity"
                    ]
                }
            ]
        },
        30: {
            indoor: [
                {
                    name: "Deep Journaling",
                    difficulty: "easy",
                    materials: ["Journal", "Pen", "Quiet space"],
                    instructions: [
                        "Create a reflective environment",
                        "Write about significant experiences",
                        "Explore your thoughts and feelings",
                        "Ask yourself meaningful questions",
                        "Note patterns or insights",
                        "End with self-compassion"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Nature Reflection",
                    difficulty: "easy",
                    materials: ["Journal", "Pen", "Quiet outdoor space"],
                    instructions: [
                        "Find a peaceful natural setting",
                        "Sit comfortably",
                        "Observe nature mindfully",
                        "Journal your reflections",
                        "Process your thoughts",
                        "Return with new perspectives"
                    ]
                }
            ]
        },
        60: {
            indoor: [
                {
                    name: "Philosophical Reading",
                    difficulty: "medium",
                    materials: ["Philosophical book or articles", "Journal"],
                    instructions: [
                        "Choose thought-provoking reading",
                        "Read slowly and reflectively",
                        "Take notes on key ideas",
                        "Relate concepts to your life",
                        "Journal your thoughts",
                        "Consider different perspectives"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Extended Nature Contemplation",
                    difficulty: "easy",
                    materials: ["Journal", "Comfortable seating"],
                    instructions: [
                        "Visit a contemplative natural space",
                        "Spend time in quiet observation",
                        "Journal your reflections",
                        "Practice mindfulness",
                        "Process deep thoughts",
                        "Return with clarity and peace"
                    ]
                }
            ]
        },
        120: {
            indoor: [
                {
                    name: "Deep Self-Reflection Session",
                    difficulty: "medium",
                    materials: ["Journal", "Quiet space", "Optional: meditation cushion"],
                    instructions: [
                        "Create a sacred space for reflection",
                        "Practice extended meditation",
                        "Journal deeply about your life",
                        "Explore your values and goals",
                        "Reflect on relationships",
                        "Consider your purpose",
                        "End with gratitude and intention"
                    ]
                }
            ],
            outdoor: [
                {
                    name: "Nature Retreat for Reflection",
                    difficulty: "easy",
                    materials: ["Journal", "Comfortable items", "Water"],
                    instructions: [
                        "Visit a peaceful natural location",
                        "Spend extended time in nature",
                        "Practice deep reflection",
                        "Journal extensively",
                        "Meditate in natural setting",
                        "Process life experiences",
                        "Return with profound insights"
                    ]
                }
            ]
        }
    }
};

// Function to get hobby recommendations based on user preferences
function getHobbyRecommendation(mood, time, energyLevel, preference) {
    // Normalize inputs
    const normalizedMood = mood || 'Happy';
    const normalizedTime = time || 30;
    const normalizedPreference = preference || 'indoor';
    
    // Get hobbies for the selected mood and time
    const timeCategory = getTimeCategory(normalizedTime);
    const moodHobbies = HOBBY_DATABASE[normalizedMood];
    
    if (!moodHobbies || !moodHobbies[timeCategory]) {
        return getDefaultHobby();
    }
    
    const availableHobbies = moodHobbies[timeCategory][normalizedPreference] || 
                             moodHobbies[timeCategory]['indoor'] || 
                             moodHobbies[timeCategory]['outdoor'] || [];
    
    if (availableHobbies.length === 0) {
        return getDefaultHobby();
    }
    
    // Filter by energy level if needed
    let filteredHobbies = availableHobbies;
    if (energyLevel === 1) { // Low energy
        filteredHobbies = availableHobbies.filter(h => h.difficulty === 'easy');
    } else if (energyLevel === 3) { // High energy
        filteredHobbies = availableHobbies.filter(h => h.difficulty !== 'easy');
    }
    
    // If filtering resulted in empty array, use all hobbies
    if (filteredHobbies.length === 0) {
        filteredHobbies = availableHobbies;
    }
    
    // Randomly select a hobby
    const randomIndex = Math.floor(Math.random() * filteredHobbies.length);
    return filteredHobbies[randomIndex];
}

// Helper function to categorize time
function getTimeCategory(time) {
    if (time <= 15) return 15;
    if (time <= 30) return 30;
    if (time <= 60) return 60;
    return 120;
}

// Default hobby if no match found
function getDefaultHobby() {
    return {
        name: "Mindful Breathing",
        difficulty: "easy",
        materials: ["Quiet space"],
        instructions: [
            "Find a comfortable position",
            "Close your eyes",
            "Take deep, slow breaths",
            "Focus on your breathing",
            "Continue for 5-10 minutes",
            "Gradually return to awareness"
        ]
    };
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { getHobbyRecommendation, HOBBY_DATABASE };
}

