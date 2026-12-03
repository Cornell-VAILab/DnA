const examples = {
 "teaser": [
  {
   "name": "Parrot",
   "focus": [
    "a green parrot"
   ],
   "prompt": "Add a green parrot perched on the woman's shoulder.",
   "clips": [
    [
     "Input source video",
     "assets/teaser-0-0.mp4"
    ],
    [
     "Naive acceleration",
     "assets/teaser-0-1.mp4"
    ],
    [
     "Role-aware acceleration (Ours)",
     "assets/teaser-0-2.mp4"
    ]
   ]
  },
  {
   "name": "Roman forum",
   "focus": [
    "the background",
    "dynamic ancient Roman forum"
   ],
   "prompt": "Replace the background with a dynamic ancient Roman forum.",
   "clips": [
    [
     "Input source video",
     "assets/teaser-1-0.mp4"
    ],
    [
     "Naive acceleration",
     "assets/teaser-1-1.mp4"
    ],
    [
     "Role-aware acceleration (Ours)",
     "assets/teaser-1-2.mp4"
    ]
   ]
  }
 ],
 "openve": [
  {
   "name": "openve-bernini-remove-openve30x-2",
   "task": "Remove",
   "prompt": "Remove the seated person with shoulder-length dark hair and a light gray scarf, preserving the background throughout the video.",
   "focus": [
    "the seated person with shoulder-length dark hair and a light gray scarf"
   ],
   "clips": [
    [
     "Source video",
     "assets/selected-openve-bernini-remove-openve30x-2-0.mp4"
    ],
    [
     "Unaccelerated",
     "assets/selected-openve-bernini-remove-openve30x-2-1.mp4"
    ],
    [
     "EasyCache",
     "assets/selected-openve-bernini-remove-openve30x-2-2.mp4"
    ],
    [
     "EasyCache + DnA",
     "assets/selected-openve-bernini-remove-openve30x-2-3.mp4"
    ]
   ]
  },
  {
   "name": "openve-bernini-add-openve30x-2",
   "task": "Add",
   "prompt": "Add a pair of wooden chopsticks diagonally across the bottom right edge of the plate, tracking the plate as the camera moves.",
   "focus": [
    "a pair of wooden chopsticks"
   ],
   "clips": [
    [
     "Source video",
     "assets/selected-openve-bernini-add-openve30x-2-0.mp4"
    ],
    [
     "Unaccelerated",
     "assets/selected-openve-bernini-add-openve30x-2-1.mp4"
    ],
    [
     "EasyCache",
     "assets/selected-openve-bernini-add-openve30x-2-2.mp4"
    ],
    [
     "EasyCache + DnA",
     "assets/selected-openve-bernini-add-openve30x-2-3.mp4"
    ]
   ]
  },
  {
   "name": "openve-bernini-style-4",
   "task": "Style",
   "focus": [
    "the background",
    "a dynamic ancient Roman forum"
   ],
   "prompt": "Replace the background with a dynamic ancient Roman forum. Include subtle movements of people walking, fluttering banners, dust motes in the sunlight, and birds flying overhead. The man in the foreground should remain perfectly still.",
   "clips": [
    [
     "Source video",
     "assets/selected-openve-bernini-style-4-0.mp4"
    ],
    [
     "Unaccelerated",
     "assets/selected-openve-bernini-style-4-1.mp4"
    ],
    [
     "EasyCache",
     "assets/selected-openve-bernini-style-4-2.mp4"
    ],
    [
     "EasyCache + DnA",
     "assets/selected-openve-bernini-style-4-3.mp4"
    ]
   ]
  },
  {
   "name": "openve-bernini-style-5",
   "task": "Style",
   "prompt": "Replace the background with a vibrant secret garden balcony scene, with flowers and vines swaying in a gentle breeze.",
   "focus": [
    "the background",
    "a vibrant secret garden balcony scene"
   ],
   "clips": [
    [
     "Source video",
     "assets/selected-openve-bernini-style-5-0.mp4"
    ],
    [
     "Unaccelerated",
     "assets/selected-openve-bernini-style-5-1.mp4"
    ],
    [
     "EasyCache",
     "assets/selected-openve-bernini-style-5-2.mp4"
    ],
    [
     "EasyCache + DnA",
     "assets/selected-openve-bernini-style-5-3.mp4"
    ]
   ]
  },
  {
   "name": "Silver-haired gentleman",
   "task": "Replace",
   "focus": [
    "the man",
    "an elderly gentleman with silver hair and wrinkles"
   ],
   "prompt": "Replace the man with an elderly gentleman with silver hair and wrinkles, preserving his pose and position.",
   "clips": [
    [
     "Source video",
     "assets/openve-bernini-replace-2-source.mp4"
    ],
    [
     "Unaccelerated",
     "assets/openve-bernini-replace-2-vanilla.mp4"
    ],
    [
     "EasyCache",
     "assets/openve-bernini-replace-2-easycache.mp4"
    ],
    [
     "EasyCache + DnA",
     "assets/openve-bernini-replace-2-ours_easycache.mp4"
    ]
   ]
  },
  {
   "name": "openve-bernini-style-openve30x-0",
   "task": "Style",
   "prompt": "Apply the pixel art style to this video, with sharp, retro-style pixels and a cohesive color palette.",
   "focus": [
    "the pixel art style"
   ],
   "clips": [
    [
     "Source video",
     "assets/selected-openve-bernini-style-openve30x-0-0.mp4"
    ],
    [
     "Unaccelerated",
     "assets/selected-openve-bernini-style-openve30x-0-1.mp4"
    ],
    [
     "EasyCache",
     "assets/selected-openve-bernini-style-openve30x-0-2.mp4"
    ],
    [
     "EasyCache + DnA",
     "assets/selected-openve-bernini-style-openve30x-0-3.mp4"
    ]
   ]
  },
  {
   "name": "openve-bernini-style-7",
   "task": "Style",
   "prompt": "Replace the background with a dynamic racetrack pit lane scene. The Porsche remains perfectly still in the foreground.",
   "focus": [
    "the background",
    "a dynamic racetrack pit lane scene"
   ],
   "clips": [
    [
     "Source video",
     "assets/selected-openve-bernini-style-7-0.mp4"
    ],
    [
     "Unaccelerated",
     "assets/selected-openve-bernini-style-7-1.mp4"
    ],
    [
     "EasyCache",
     "assets/selected-openve-bernini-style-7-2.mp4"
    ],
    [
     "EasyCache + DnA",
     "assets/selected-openve-bernini-style-7-3.mp4"
    ]
   ]
  },
  {
   "name": "openve-bernini-replace-openve30x-4",
   "task": "Replace",
   "prompt": "Replace the man's light gray suit jacket and white shirt with a sharp dark navy blue business suit jacket, white shirt, and red silk tie, ensuring the new attire fits his pose and position perfectly within the scene.",
   "focus": [
    "the man's light gray suit jacket and white shirt",
    "dark navy blue business suit jacket",
    "red silk tie"
   ],
   "clips": [
    [
     "Source video",
     "assets/selected-openve-bernini-replace-openve30x-4-0.mp4"
    ],
    [
     "Unaccelerated",
     "assets/selected-openve-bernini-replace-openve30x-4-1.mp4"
    ],
    [
     "EasyCache",
     "assets/selected-openve-bernini-replace-openve30x-4-2.mp4"
    ],
    [
     "EasyCache + DnA",
     "assets/selected-openve-bernini-replace-openve30x-4-3.mp4"
    ]
   ]
  }
 ],
 "gallery": [
  {
   "name": "s35-replace-1",
   "task": "Replace",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Replace the German Shepherd dog with a panda sitting on the path.",
   "focus": [
    "the German Shepherd dog",
    "a panda"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4068820-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-1/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-replace-1/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-replace-1/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Dog to panda"
  },
  {
   "name": "s45-remove-9",
   "task": "Remove",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Remove the man in the green hoodie.",
   "focus": [
    "the man in the green hoodie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-remove-9/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s45-remove-9/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s45-remove-9/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Green hoodie"
  },
  {
   "name": "s45-style-8",
   "task": "Style",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Convert the video into a Ukiyo-e style.",
   "focus": [
    "Ukiyo-e style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-style-8/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s45-style-8/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s45-style-8/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Ukiyo-e"
  },
  {
   "name": "s35-replace-5",
   "task": "Replace",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Replace the red and white striped lighthouse in the background with an ancient stone watchtower.",
   "focus": [
    "the red and white striped lighthouse",
    "an ancient stone watchtower"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5081743-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-5/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-replace-5/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-replace-5/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Stone watchtower"
  },
  {
   "name": "s35-add-7",
   "task": "Add",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Add a colorful party hat on the boy's head.",
   "focus": [
    "a colorful party hat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-add-7/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-add-7/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-add-7/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Party hat"
  },
  {
   "name": "s45-remove-5",
   "task": "Remove",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Remove the coffee cup and saucer from the table.",
   "focus": [
    "the coffee cup and saucer"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-remove-5/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s45-remove-5/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s45-remove-5/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Cup and saucer"
  },
  {
   "name": "s20-style-1",
   "task": "Style",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Convert the video into a Van Gogh style.",
   "focus": [
    "Van Gogh style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s20-style-1/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s20-style-1/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s20-style-1/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Van Gogh"
  },
  {
   "name": "s45-add-7",
   "task": "Add",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Add a open pizza box and several empty energy drink cans on the desk.",
   "focus": [
    "a open pizza box and several empty energy drink cans"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5377684-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-add-7/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s45-add-7/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s45-add-7/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Pizza box and cans"
  },
  {
   "name": "s20-remove-4",
   "task": "Remove",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Remove the mallard duck from the water.",
   "focus": [
    "the mallard duck"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s20-remove-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s20-remove-4/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s20-remove-4/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Mallard duck"
  },
  {
   "name": "s35-remove-8",
   "task": "Remove",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Remove the chipmunk on the right.",
   "focus": [
    "the chipmunk on the right"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4704244-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-remove-8/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-remove-8/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-remove-8/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Chipmunk"
  },
  {
   "name": "s35-replace-3",
   "task": "Replace",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Replace the grey Weimaraner dog with a golden retriever.",
   "focus": [
    "the grey Weimaraner dog",
    "a golden retriever"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4747171-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-3/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-replace-3/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-replace-3/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Golden retriever"
  },
  {
   "name": "s35-replace-7",
   "task": "Replace",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Replace the woman sitting in the chair with an elderly man wearing headphones.",
   "focus": [
    "the woman sitting in the chair",
    "an elderly man wearing headphones"
   ],
   "clips": [
    [
     "Source video",
     "media/input/7275094-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-7/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-replace-7/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-replace-7/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Man with headphones"
  },
  {
   "name": "s35-style-2",
   "task": "Style",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Convert the video into a Sketch style.",
   "focus": [
    "Sketch style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/9631752-uhd_4096_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-2/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-style-2/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-style-2/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Sketch"
  },
  {
   "name": "s35-style-4",
   "task": "Style",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Convert the video into a Paper Cutting style.",
   "focus": [
    "Paper Cutting style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3254006-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-style-4/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-style-4/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Paper cutting"
  },
  {
   "name": "s35-add-5",
   "task": "Add",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Add a birthday cake with candles on the floor in front of the dogs.",
   "focus": [
    "a birthday cake with candles"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4772989-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-add-5/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-add-5/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-add-5/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Birthday cake"
  },
  {
   "name": "s45-add-5",
   "task": "Add",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Add a croissant on a small plate next to the coffee cup.",
   "focus": [
    "a croissant on a small plate"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-add-5/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s45-add-5/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s45-add-5/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Croissant"
  },
  {
   "name": "s35-remove-4",
   "task": "Remove",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Remove the woman on the left.",
   "focus": [
    "the woman on the left"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-remove-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-remove-4/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-remove-4/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Woman on the left"
  },
  {
   "name": "s45-remove-10",
   "task": "Remove",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Remove the young boy from the bed.",
   "focus": [
    "the young boy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-remove-10/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s45-remove-10/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s45-remove-10/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Young boy"
  },
  {
   "name": "s45-remove-3",
   "task": "Remove",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Remove the brown poodle puppy from the sofa.",
   "focus": [
    "the brown poodle puppy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-remove-3/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s45-remove-3/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s45-remove-3/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Poodle puppy"
  },
  {
   "name": "s45-replace-6",
   "task": "Replace",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Replace the woman sitting at the desk with a raccoon sitting in her place, interacting with the laptop and looking at the sticky notes on the glass wall.",
   "focus": [
    "the woman sitting at the desk",
    "a raccoon"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-replace-6/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s45-replace-6/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s45-replace-6/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Raccoon at desk"
  },
  {
   "name": "s35-replace-4",
   "task": "Replace",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Replace the bulldog on the grass with a pot-bellied pig.",
   "focus": [
    "the bulldog on the grass",
    "a pot-bellied pig"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4874384-uhd_3840_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-replace-4/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-replace-4/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Pot-bellied pig"
  },
  {
   "name": "s45-replace-10",
   "task": "Replace",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Replace the white coffee cup with a stack of three colorful macarons.",
   "focus": [
    "the white coffee cup",
    "a stack of three colorful macarons"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-replace-10/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s45-replace-10/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s45-replace-10/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Macarons"
  },
  {
   "name": "s35-style-6",
   "task": "Style",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Convert the video into a Irasutoya style.",
   "focus": [
    "Irasutoya style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855934-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-6/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-style-6/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-style-6/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Irasutoya"
  },
  {
   "name": "s35-style-3",
   "task": "Style",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Convert the video into a Watercolor style.",
   "focus": [
    "Watercolor style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855029-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-3/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-style-3/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-style-3/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Watercolor"
  },
  {
   "name": "s35-style-7",
   "task": "Style",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Convert the video into a Jojo style.",
   "focus": [
    "Jojo style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3195531-uhd_3840_2160_25fps_resampled.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-7/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-style-7/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-style-7/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Jojo"
  },
  {
   "name": "s35-add-6",
   "task": "Add",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Add a small, red bow tie around the Corgi's neck.",
   "focus": [
    "a small, red bow tie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-add-6/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-add-6/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-add-6/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Red bow tie"
  },
  {
   "name": "s35-remove-0",
   "task": "Remove",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Remove the entire vase of flowers.",
   "focus": [
    "the entire vase of flowers"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1847910-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-remove-0/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-remove-0/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-remove-0/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Vase of flowers"
  },
  {
   "name": "s45-replace-1",
   "task": "Replace",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Replace the takeaway coffee cup in the foreground with a clear glass of water.",
   "focus": [
    "the takeaway coffee cup in the foreground",
    "a clear glass of water"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-replace-1/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s45-replace-1/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s45-replace-1/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Glass of water"
  },
  {
   "name": "s35-style-0",
   "task": "Style",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Convert the video into a Ghibli style.",
   "focus": [
    "Ghibli style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-0/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-style-0/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-style-0/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Ghibli"
  },
  {
   "name": "s20-add-4",
   "task": "Add",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Add a small pink paper boat floating on the water to the left of the duck.",
   "focus": [
    "a small pink paper boat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s20-add-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s20-add-4/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s20-add-4/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Pink paper boat"
  },
  {
   "name": "s45-add-1",
   "task": "Add",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Add a small, red dragon with wings perched on the desk next to the man.",
   "focus": [
    "a small, red dragon with wings"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-add-1/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s45-add-1/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s45-add-1/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Red dragon"
  },
  {
   "name": "s35-add-2",
   "task": "Add",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Add a gorilla on the left, standing and trying to copy the dance moves.",
   "focus": [
    "a gorilla"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-add-2/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-add-2/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-add-2/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Dancing gorilla"
  },
  {
   "name": "s35-replace-1",
   "task": "Replace",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Replace the German Shepherd dog with a panda sitting on the path.",
   "focus": [
    "the German Shepherd dog",
    "a panda"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4068820-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-1/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-replace-1/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-replace-1/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Dog to panda"
  },
  {
   "name": "s45-remove-9",
   "task": "Remove",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Remove the man in the green hoodie.",
   "focus": [
    "the man in the green hoodie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-remove-9/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s45-remove-9/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s45-remove-9/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Green hoodie"
  },
  {
   "name": "s45-style-8",
   "task": "Style",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Convert the video into a Ukiyo-e style.",
   "focus": [
    "Ukiyo-e style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-style-8/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s45-style-8/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s45-style-8/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Ukiyo-e"
  },
  {
   "name": "s35-replace-5",
   "task": "Replace",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Replace the red and white striped lighthouse in the background with an ancient stone watchtower.",
   "focus": [
    "the red and white striped lighthouse",
    "an ancient stone watchtower"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5081743-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-5/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-replace-5/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-replace-5/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Stone watchtower"
  },
  {
   "name": "s35-add-7",
   "task": "Add",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Add a colorful party hat on the boy's head.",
   "focus": [
    "a colorful party hat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-add-7/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-add-7/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-add-7/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Party hat"
  },
  {
   "name": "s45-remove-5",
   "task": "Remove",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Remove the coffee cup and saucer from the table.",
   "focus": [
    "the coffee cup and saucer"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-remove-5/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s45-remove-5/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s45-remove-5/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Cup and saucer"
  },
  {
   "name": "s20-style-1",
   "task": "Style",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Convert the video into a Van Gogh style.",
   "focus": [
    "Van Gogh style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s20-style-1/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s20-style-1/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s20-style-1/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Van Gogh"
  },
  {
   "name": "s45-add-7",
   "task": "Add",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Add a open pizza box and several empty energy drink cans on the desk.",
   "focus": [
    "a open pizza box and several empty energy drink cans"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5377684-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-add-7/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s45-add-7/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s45-add-7/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Pizza box and cans"
  },
  {
   "name": "s20-remove-4",
   "task": "Remove",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Remove the mallard duck from the water.",
   "focus": [
    "the mallard duck"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s20-remove-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s20-remove-4/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s20-remove-4/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Mallard duck"
  },
  {
   "name": "s35-remove-8",
   "task": "Remove",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Remove the chipmunk on the right.",
   "focus": [
    "the chipmunk on the right"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4704244-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-remove-8/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-remove-8/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-remove-8/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Chipmunk"
  },
  {
   "name": "s35-replace-3",
   "task": "Replace",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Replace the grey Weimaraner dog with a golden retriever.",
   "focus": [
    "the grey Weimaraner dog",
    "a golden retriever"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4747171-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-3/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-replace-3/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-replace-3/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Golden retriever"
  },
  {
   "name": "s35-replace-7",
   "task": "Replace",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Replace the woman sitting in the chair with an elderly man wearing headphones.",
   "focus": [
    "the woman sitting in the chair",
    "an elderly man wearing headphones"
   ],
   "clips": [
    [
     "Source video",
     "media/input/7275094-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-7/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-replace-7/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-replace-7/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Man with headphones"
  },
  {
   "name": "s35-style-2",
   "task": "Style",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Convert the video into a Sketch style.",
   "focus": [
    "Sketch style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/9631752-uhd_4096_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-2/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-style-2/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-style-2/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Sketch"
  },
  {
   "name": "s35-style-4",
   "task": "Style",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Convert the video into a Paper Cutting style.",
   "focus": [
    "Paper Cutting style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3254006-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-style-4/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-style-4/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Paper cutting"
  },
  {
   "name": "s35-add-5",
   "task": "Add",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Add a birthday cake with candles on the floor in front of the dogs.",
   "focus": [
    "a birthday cake with candles"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4772989-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-add-5/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-add-5/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-add-5/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Birthday cake"
  },
  {
   "name": "s45-add-5",
   "task": "Add",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Add a croissant on a small plate next to the coffee cup.",
   "focus": [
    "a croissant on a small plate"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-add-5/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s45-add-5/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s45-add-5/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Croissant"
  },
  {
   "name": "s35-remove-4",
   "task": "Remove",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Remove the woman on the left.",
   "focus": [
    "the woman on the left"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-remove-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-remove-4/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-remove-4/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Woman on the left"
  },
  {
   "name": "s45-remove-10",
   "task": "Remove",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Remove the young boy from the bed.",
   "focus": [
    "the young boy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-remove-10/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s45-remove-10/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s45-remove-10/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Young boy"
  },
  {
   "name": "s45-remove-3",
   "task": "Remove",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Remove the brown poodle puppy from the sofa.",
   "focus": [
    "the brown poodle puppy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-remove-3/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s45-remove-3/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s45-remove-3/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Poodle puppy"
  },
  {
   "name": "s45-replace-6",
   "task": "Replace",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Replace the woman sitting at the desk with a raccoon sitting in her place, interacting with the laptop and looking at the sticky notes on the glass wall.",
   "focus": [
    "the woman sitting at the desk",
    "a raccoon"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-replace-6/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s45-replace-6/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s45-replace-6/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Raccoon at desk"
  },
  {
   "name": "s35-replace-4",
   "task": "Replace",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Replace the bulldog on the grass with a pot-bellied pig.",
   "focus": [
    "the bulldog on the grass",
    "a pot-bellied pig"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4874384-uhd_3840_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-replace-4/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-replace-4/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Pot-bellied pig"
  },
  {
   "name": "s45-replace-10",
   "task": "Replace",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Replace the white coffee cup with a stack of three colorful macarons.",
   "focus": [
    "the white coffee cup",
    "a stack of three colorful macarons"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-replace-10/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s45-replace-10/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s45-replace-10/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Macarons"
  },
  {
   "name": "s35-style-6",
   "task": "Style",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Convert the video into a Irasutoya style.",
   "focus": [
    "Irasutoya style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855934-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-6/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-style-6/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-style-6/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Irasutoya"
  },
  {
   "name": "s35-style-3",
   "task": "Style",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Convert the video into a Watercolor style.",
   "focus": [
    "Watercolor style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855029-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-3/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-style-3/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-style-3/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Watercolor"
  },
  {
   "name": "s35-style-7",
   "task": "Style",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Convert the video into a Jojo style.",
   "focus": [
    "Jojo style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3195531-uhd_3840_2160_25fps_resampled.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-7/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-style-7/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-style-7/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Jojo"
  },
  {
   "name": "s35-add-6",
   "task": "Add",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Add a small, red bow tie around the Corgi's neck.",
   "focus": [
    "a small, red bow tie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-add-6/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-add-6/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-add-6/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Red bow tie"
  },
  {
   "name": "s35-remove-0",
   "task": "Remove",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Remove the entire vase of flowers.",
   "focus": [
    "the entire vase of flowers"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1847910-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-remove-0/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-remove-0/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-remove-0/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Vase of flowers"
  },
  {
   "name": "s45-replace-1",
   "task": "Replace",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Replace the takeaway coffee cup in the foreground with a clear glass of water.",
   "focus": [
    "the takeaway coffee cup in the foreground",
    "a clear glass of water"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-replace-1/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s45-replace-1/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s45-replace-1/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Glass of water"
  },
  {
   "name": "s35-style-0",
   "task": "Style",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Convert the video into a Ghibli style.",
   "focus": [
    "Ghibli style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-0/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-style-0/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-style-0/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Ghibli"
  },
  {
   "name": "s20-add-4",
   "task": "Add",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Add a small pink paper boat floating on the water to the left of the duck.",
   "focus": [
    "a small pink paper boat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s20-add-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s20-add-4/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s20-add-4/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Pink paper boat"
  },
  {
   "name": "s45-add-1",
   "task": "Add",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Add a small, red dragon with wings perched on the desk next to the man.",
   "focus": [
    "a small, red dragon with wings"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-add-1/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s45-add-1/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s45-add-1/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Red dragon"
  },
  {
   "name": "s35-add-2",
   "task": "Add",
   "editor": "ReCo",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Add a gorilla on the left, standing and trying to copy the dance moves.",
   "focus": [
    "a gorilla"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-add-2/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/reco/s35-add-2/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/reco/s35-add-2/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Dancing gorilla"
  },
  {
   "name": "s35-replace-1",
   "task": "Replace",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Replace the German Shepherd dog with a panda sitting on the path.",
   "focus": [
    "the German Shepherd dog",
    "a panda"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4068820-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-1/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-replace-1/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-replace-1/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Dog to panda"
  },
  {
   "name": "s45-remove-9",
   "task": "Remove",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Remove the man in the green hoodie.",
   "focus": [
    "the man in the green hoodie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-remove-9/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s45-remove-9/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s45-remove-9/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Green hoodie"
  },
  {
   "name": "s45-style-8",
   "task": "Style",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Convert the video into a Ukiyo-e style.",
   "focus": [
    "Ukiyo-e style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-style-8/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s45-style-8/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s45-style-8/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Ukiyo-e"
  },
  {
   "name": "s35-replace-5",
   "task": "Replace",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Replace the red and white striped lighthouse in the background with an ancient stone watchtower.",
   "focus": [
    "the red and white striped lighthouse",
    "an ancient stone watchtower"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5081743-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-5/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-replace-5/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-replace-5/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Stone watchtower"
  },
  {
   "name": "s35-add-7",
   "task": "Add",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Add a colorful party hat on the boy's head.",
   "focus": [
    "a colorful party hat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-add-7/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-add-7/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-add-7/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Party hat"
  },
  {
   "name": "s45-remove-5",
   "task": "Remove",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Remove the coffee cup and saucer from the table.",
   "focus": [
    "the coffee cup and saucer"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-remove-5/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s45-remove-5/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s45-remove-5/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Cup and saucer"
  },
  {
   "name": "s20-style-1",
   "task": "Style",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Convert the video into a Van Gogh style.",
   "focus": [
    "Van Gogh style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s20-style-1/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s20-style-1/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s20-style-1/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Van Gogh"
  },
  {
   "name": "s45-add-7",
   "task": "Add",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Add a open pizza box and several empty energy drink cans on the desk.",
   "focus": [
    "a open pizza box and several empty energy drink cans"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5377684-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-add-7/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s45-add-7/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s45-add-7/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Pizza box and cans"
  },
  {
   "name": "s20-remove-4",
   "task": "Remove",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Remove the mallard duck from the water.",
   "focus": [
    "the mallard duck"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s20-remove-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s20-remove-4/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s20-remove-4/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Mallard duck"
  },
  {
   "name": "s35-remove-8",
   "task": "Remove",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Remove the chipmunk on the right.",
   "focus": [
    "the chipmunk on the right"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4704244-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-remove-8/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-remove-8/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-remove-8/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Chipmunk"
  },
  {
   "name": "s35-replace-3",
   "task": "Replace",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Replace the grey Weimaraner dog with a golden retriever.",
   "focus": [
    "the grey Weimaraner dog",
    "a golden retriever"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4747171-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-3/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-replace-3/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-replace-3/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Golden retriever"
  },
  {
   "name": "s35-replace-7",
   "task": "Replace",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Replace the woman sitting in the chair with an elderly man wearing headphones.",
   "focus": [
    "the woman sitting in the chair",
    "an elderly man wearing headphones"
   ],
   "clips": [
    [
     "Source video",
     "media/input/7275094-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-7/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-replace-7/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-replace-7/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Man with headphones"
  },
  {
   "name": "s35-style-2",
   "task": "Style",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Convert the video into a Sketch style.",
   "focus": [
    "Sketch style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/9631752-uhd_4096_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-2/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-style-2/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-style-2/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Sketch"
  },
  {
   "name": "s35-style-4",
   "task": "Style",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Convert the video into a Paper Cutting style.",
   "focus": [
    "Paper Cutting style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3254006-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-style-4/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-style-4/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Paper cutting"
  },
  {
   "name": "s35-add-5",
   "task": "Add",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Add a birthday cake with candles on the floor in front of the dogs.",
   "focus": [
    "a birthday cake with candles"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4772989-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-add-5/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-add-5/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-add-5/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Birthday cake"
  },
  {
   "name": "s45-add-5",
   "task": "Add",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Add a croissant on a small plate next to the coffee cup.",
   "focus": [
    "a croissant on a small plate"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-add-5/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s45-add-5/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s45-add-5/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Croissant"
  },
  {
   "name": "s35-remove-4",
   "task": "Remove",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Remove the woman on the left.",
   "focus": [
    "the woman on the left"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-remove-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-remove-4/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-remove-4/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Woman on the left"
  },
  {
   "name": "s45-remove-10",
   "task": "Remove",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Remove the young boy from the bed.",
   "focus": [
    "the young boy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-remove-10/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s45-remove-10/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s45-remove-10/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Young boy"
  },
  {
   "name": "s45-remove-3",
   "task": "Remove",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Remove the brown poodle puppy from the sofa.",
   "focus": [
    "the brown poodle puppy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-remove-3/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s45-remove-3/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s45-remove-3/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Poodle puppy"
  },
  {
   "name": "s45-replace-6",
   "task": "Replace",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Replace the woman sitting at the desk with a raccoon sitting in her place, interacting with the laptop and looking at the sticky notes on the glass wall.",
   "focus": [
    "the woman sitting at the desk",
    "a raccoon"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-replace-6/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s45-replace-6/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s45-replace-6/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Raccoon at desk"
  },
  {
   "name": "s35-replace-4",
   "task": "Replace",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Replace the bulldog on the grass with a pot-bellied pig.",
   "focus": [
    "the bulldog on the grass",
    "a pot-bellied pig"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4874384-uhd_3840_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-replace-4/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-replace-4/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Pot-bellied pig"
  },
  {
   "name": "s45-replace-10",
   "task": "Replace",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Replace the white coffee cup with a stack of three colorful macarons.",
   "focus": [
    "the white coffee cup",
    "a stack of three colorful macarons"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-replace-10/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s45-replace-10/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s45-replace-10/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Macarons"
  },
  {
   "name": "s35-style-6",
   "task": "Style",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Convert the video into a Irasutoya style.",
   "focus": [
    "Irasutoya style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855934-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-6/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-style-6/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-style-6/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Irasutoya"
  },
  {
   "name": "s35-style-3",
   "task": "Style",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Convert the video into a Watercolor style.",
   "focus": [
    "Watercolor style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855029-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-3/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-style-3/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-style-3/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Watercolor"
  },
  {
   "name": "s35-style-7",
   "task": "Style",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Convert the video into a Jojo style.",
   "focus": [
    "Jojo style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3195531-uhd_3840_2160_25fps_resampled.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-7/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-style-7/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-style-7/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Jojo"
  },
  {
   "name": "s35-add-6",
   "task": "Add",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Add a small, red bow tie around the Corgi's neck.",
   "focus": [
    "a small, red bow tie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-add-6/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-add-6/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-add-6/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Red bow tie"
  },
  {
   "name": "s35-remove-0",
   "task": "Remove",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Remove the entire vase of flowers.",
   "focus": [
    "the entire vase of flowers"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1847910-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-remove-0/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-remove-0/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-remove-0/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Vase of flowers"
  },
  {
   "name": "s45-replace-1",
   "task": "Replace",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Replace the takeaway coffee cup in the foreground with a clear glass of water.",
   "focus": [
    "the takeaway coffee cup in the foreground",
    "a clear glass of water"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-replace-1/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s45-replace-1/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s45-replace-1/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Glass of water"
  },
  {
   "name": "s35-style-0",
   "task": "Style",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Convert the video into a Ghibli style.",
   "focus": [
    "Ghibli style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-0/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-style-0/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-style-0/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Ghibli"
  },
  {
   "name": "s20-add-4",
   "task": "Add",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Add a small pink paper boat floating on the water to the left of the duck.",
   "focus": [
    "a small pink paper boat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s20-add-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s20-add-4/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s20-add-4/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Pink paper boat"
  },
  {
   "name": "s45-add-1",
   "task": "Add",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Add a small, red dragon with wings perched on the desk next to the man.",
   "focus": [
    "a small, red dragon with wings"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-add-1/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s45-add-1/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s45-add-1/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Red dragon"
  },
  {
   "name": "s35-add-2",
   "task": "Add",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Add a gorilla on the left, standing and trying to copy the dance moves.",
   "focus": [
    "a gorilla"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-add-2/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-add-2/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-add-2/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Dancing gorilla"
  },
  {
   "name": "s35-replace-1",
   "task": "Replace",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Replace the German Shepherd dog with a panda sitting on the path.",
   "focus": [
    "the German Shepherd dog",
    "a panda"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4068820-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-1/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-replace-1/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-replace-1/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Dog to panda"
  },
  {
   "name": "s45-remove-9",
   "task": "Remove",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Remove the man in the green hoodie.",
   "focus": [
    "the man in the green hoodie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-remove-9/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s45-remove-9/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s45-remove-9/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Green hoodie"
  },
  {
   "name": "s45-style-8",
   "task": "Style",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Convert the video into a Ukiyo-e style.",
   "focus": [
    "Ukiyo-e style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-style-8/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s45-style-8/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s45-style-8/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Ukiyo-e"
  },
  {
   "name": "s35-replace-5",
   "task": "Replace",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Replace the red and white striped lighthouse in the background with an ancient stone watchtower.",
   "focus": [
    "the red and white striped lighthouse",
    "an ancient stone watchtower"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5081743-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-5/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-replace-5/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-replace-5/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Stone watchtower"
  },
  {
   "name": "s35-add-7",
   "task": "Add",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Add a colorful party hat on the boy's head.",
   "focus": [
    "a colorful party hat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-add-7/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-add-7/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-add-7/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Party hat"
  },
  {
   "name": "s45-remove-5",
   "task": "Remove",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Remove the coffee cup and saucer from the table.",
   "focus": [
    "the coffee cup and saucer"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-remove-5/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s45-remove-5/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s45-remove-5/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Cup and saucer"
  },
  {
   "name": "s20-style-1",
   "task": "Style",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Convert the video into a Van Gogh style.",
   "focus": [
    "Van Gogh style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s20-style-1/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s20-style-1/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s20-style-1/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Van Gogh"
  },
  {
   "name": "s45-add-7",
   "task": "Add",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Add a open pizza box and several empty energy drink cans on the desk.",
   "focus": [
    "a open pizza box and several empty energy drink cans"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5377684-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-add-7/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s45-add-7/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s45-add-7/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Pizza box and cans"
  },
  {
   "name": "s20-remove-4",
   "task": "Remove",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Remove the mallard duck from the water.",
   "focus": [
    "the mallard duck"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s20-remove-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s20-remove-4/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s20-remove-4/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Mallard duck"
  },
  {
   "name": "s35-remove-8",
   "task": "Remove",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Remove the chipmunk on the right.",
   "focus": [
    "the chipmunk on the right"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4704244-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-remove-8/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-remove-8/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-remove-8/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Chipmunk"
  },
  {
   "name": "s35-replace-3",
   "task": "Replace",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Replace the grey Weimaraner dog with a golden retriever.",
   "focus": [
    "the grey Weimaraner dog",
    "a golden retriever"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4747171-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-3/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-replace-3/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-replace-3/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Golden retriever"
  },
  {
   "name": "s35-replace-7",
   "task": "Replace",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Replace the woman sitting in the chair with an elderly man wearing headphones.",
   "focus": [
    "the woman sitting in the chair",
    "an elderly man wearing headphones"
   ],
   "clips": [
    [
     "Source video",
     "media/input/7275094-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-7/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-replace-7/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-replace-7/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Man with headphones"
  },
  {
   "name": "s35-style-2",
   "task": "Style",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Convert the video into a Sketch style.",
   "focus": [
    "Sketch style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/9631752-uhd_4096_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-2/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-style-2/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-style-2/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Sketch"
  },
  {
   "name": "s35-style-4",
   "task": "Style",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Convert the video into a Paper Cutting style.",
   "focus": [
    "Paper Cutting style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3254006-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-style-4/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-style-4/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Paper cutting"
  },
  {
   "name": "s35-add-5",
   "task": "Add",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Add a birthday cake with candles on the floor in front of the dogs.",
   "focus": [
    "a birthday cake with candles"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4772989-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-add-5/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-add-5/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-add-5/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Birthday cake"
  },
  {
   "name": "s45-add-5",
   "task": "Add",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Add a croissant on a small plate next to the coffee cup.",
   "focus": [
    "a croissant on a small plate"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-add-5/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s45-add-5/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s45-add-5/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Croissant"
  },
  {
   "name": "s35-remove-4",
   "task": "Remove",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Remove the woman on the left.",
   "focus": [
    "the woman on the left"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-remove-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-remove-4/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-remove-4/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Woman on the left"
  },
  {
   "name": "s45-remove-10",
   "task": "Remove",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Remove the young boy from the bed.",
   "focus": [
    "the young boy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-remove-10/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s45-remove-10/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s45-remove-10/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Young boy"
  },
  {
   "name": "s45-remove-3",
   "task": "Remove",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Remove the brown poodle puppy from the sofa.",
   "focus": [
    "the brown poodle puppy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-remove-3/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s45-remove-3/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s45-remove-3/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Poodle puppy"
  },
  {
   "name": "s45-replace-6",
   "task": "Replace",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Replace the woman sitting at the desk with a raccoon sitting in her place, interacting with the laptop and looking at the sticky notes on the glass wall.",
   "focus": [
    "the woman sitting at the desk",
    "a raccoon"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-replace-6/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s45-replace-6/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s45-replace-6/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Raccoon at desk"
  },
  {
   "name": "s35-replace-4",
   "task": "Replace",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Replace the bulldog on the grass with a pot-bellied pig.",
   "focus": [
    "the bulldog on the grass",
    "a pot-bellied pig"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4874384-uhd_3840_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-replace-4/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-replace-4/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Pot-bellied pig"
  },
  {
   "name": "s45-replace-10",
   "task": "Replace",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Replace the white coffee cup with a stack of three colorful macarons.",
   "focus": [
    "the white coffee cup",
    "a stack of three colorful macarons"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-replace-10/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s45-replace-10/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s45-replace-10/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Macarons"
  },
  {
   "name": "s35-style-6",
   "task": "Style",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Convert the video into a Irasutoya style.",
   "focus": [
    "Irasutoya style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855934-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-6/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-style-6/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-style-6/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Irasutoya"
  },
  {
   "name": "s35-style-3",
   "task": "Style",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Convert the video into a Watercolor style.",
   "focus": [
    "Watercolor style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855029-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-3/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-style-3/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-style-3/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Watercolor"
  },
  {
   "name": "s35-style-7",
   "task": "Style",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Convert the video into a Jojo style.",
   "focus": [
    "Jojo style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3195531-uhd_3840_2160_25fps_resampled.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-7/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-style-7/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-style-7/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Jojo"
  },
  {
   "name": "s35-add-6",
   "task": "Add",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Add a small, red bow tie around the Corgi's neck.",
   "focus": [
    "a small, red bow tie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-add-6/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-add-6/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-add-6/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Red bow tie"
  },
  {
   "name": "s35-remove-0",
   "task": "Remove",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Remove the entire vase of flowers.",
   "focus": [
    "the entire vase of flowers"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1847910-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-remove-0/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-remove-0/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-remove-0/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Vase of flowers"
  },
  {
   "name": "s45-replace-1",
   "task": "Replace",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Replace the takeaway coffee cup in the foreground with a clear glass of water.",
   "focus": [
    "the takeaway coffee cup in the foreground",
    "a clear glass of water"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-replace-1/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s45-replace-1/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s45-replace-1/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Glass of water"
  },
  {
   "name": "s35-style-0",
   "task": "Style",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Convert the video into a Ghibli style.",
   "focus": [
    "Ghibli style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-0/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-style-0/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-style-0/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Ghibli"
  },
  {
   "name": "s20-add-4",
   "task": "Add",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Add a small pink paper boat floating on the water to the left of the duck.",
   "focus": [
    "a small pink paper boat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s20-add-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s20-add-4/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s20-add-4/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Pink paper boat"
  },
  {
   "name": "s45-add-1",
   "task": "Add",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Add a small, red dragon with wings perched on the desk next to the man.",
   "focus": [
    "a small, red dragon with wings"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-add-1/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s45-add-1/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s45-add-1/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Red dragon"
  },
  {
   "name": "s35-add-2",
   "task": "Add",
   "editor": "ReCo",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Add a gorilla on the left, standing and trying to copy the dance moves.",
   "focus": [
    "a gorilla"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-add-2/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/reco/s35-add-2/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/reco/s35-add-2/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Dancing gorilla"
  },
  {
   "name": "s35-replace-1",
   "task": "Replace",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Replace the German Shepherd dog with a panda sitting on the path.",
   "focus": [
    "the German Shepherd dog",
    "a panda"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4068820-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-1/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-replace-1/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-replace-1/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Dog to panda"
  },
  {
   "name": "s45-remove-9",
   "task": "Remove",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Remove the man in the green hoodie.",
   "focus": [
    "the man in the green hoodie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-remove-9/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s45-remove-9/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s45-remove-9/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Green hoodie"
  },
  {
   "name": "s45-style-8",
   "task": "Style",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Convert the video into a Ukiyo-e style.",
   "focus": [
    "Ukiyo-e style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-style-8/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s45-style-8/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s45-style-8/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Ukiyo-e"
  },
  {
   "name": "s35-replace-5",
   "task": "Replace",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Replace the red and white striped lighthouse in the background with an ancient stone watchtower.",
   "focus": [
    "the red and white striped lighthouse",
    "an ancient stone watchtower"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5081743-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-5/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-replace-5/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-replace-5/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Stone watchtower"
  },
  {
   "name": "s35-add-7",
   "task": "Add",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Add a colorful party hat on the boy's head.",
   "focus": [
    "a colorful party hat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-add-7/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-add-7/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-add-7/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Party hat"
  },
  {
   "name": "s45-remove-5",
   "task": "Remove",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Remove the coffee cup and saucer from the table.",
   "focus": [
    "the coffee cup and saucer"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-remove-5/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s45-remove-5/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s45-remove-5/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Cup and saucer"
  },
  {
   "name": "s20-style-1",
   "task": "Style",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Convert the video into a Van Gogh style.",
   "focus": [
    "Van Gogh style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s20-style-1/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s20-style-1/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s20-style-1/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Van Gogh"
  },
  {
   "name": "s45-add-7",
   "task": "Add",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Add a open pizza box and several empty energy drink cans on the desk.",
   "focus": [
    "a open pizza box and several empty energy drink cans"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5377684-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-add-7/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s45-add-7/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s45-add-7/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Pizza box and cans"
  },
  {
   "name": "s20-remove-4",
   "task": "Remove",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Remove the mallard duck from the water.",
   "focus": [
    "the mallard duck"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s20-remove-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s20-remove-4/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s20-remove-4/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Mallard duck"
  },
  {
   "name": "s35-remove-8",
   "task": "Remove",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Remove the chipmunk on the right.",
   "focus": [
    "the chipmunk on the right"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4704244-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-remove-8/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-remove-8/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-remove-8/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Chipmunk"
  },
  {
   "name": "s35-replace-3",
   "task": "Replace",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Replace the grey Weimaraner dog with a golden retriever.",
   "focus": [
    "the grey Weimaraner dog",
    "a golden retriever"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4747171-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-3/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-replace-3/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-replace-3/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Golden retriever"
  },
  {
   "name": "s35-replace-7",
   "task": "Replace",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Replace the woman sitting in the chair with an elderly man wearing headphones.",
   "focus": [
    "the woman sitting in the chair",
    "an elderly man wearing headphones"
   ],
   "clips": [
    [
     "Source video",
     "media/input/7275094-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-7/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-replace-7/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-replace-7/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Man with headphones"
  },
  {
   "name": "s35-style-2",
   "task": "Style",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Convert the video into a Sketch style.",
   "focus": [
    "Sketch style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/9631752-uhd_4096_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-2/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-style-2/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-style-2/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Sketch"
  },
  {
   "name": "s35-style-4",
   "task": "Style",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Convert the video into a Paper Cutting style.",
   "focus": [
    "Paper Cutting style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3254006-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-style-4/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-style-4/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Paper cutting"
  },
  {
   "name": "s35-add-5",
   "task": "Add",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Add a birthday cake with candles on the floor in front of the dogs.",
   "focus": [
    "a birthday cake with candles"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4772989-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-add-5/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-add-5/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-add-5/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Birthday cake"
  },
  {
   "name": "s45-add-5",
   "task": "Add",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Add a croissant on a small plate next to the coffee cup.",
   "focus": [
    "a croissant on a small plate"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-add-5/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s45-add-5/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s45-add-5/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Croissant"
  },
  {
   "name": "s35-remove-4",
   "task": "Remove",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Remove the woman on the left.",
   "focus": [
    "the woman on the left"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-remove-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-remove-4/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-remove-4/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Woman on the left"
  },
  {
   "name": "s45-remove-10",
   "task": "Remove",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Remove the young boy from the bed.",
   "focus": [
    "the young boy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-remove-10/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s45-remove-10/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s45-remove-10/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Young boy"
  },
  {
   "name": "s45-remove-3",
   "task": "Remove",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Remove the brown poodle puppy from the sofa.",
   "focus": [
    "the brown poodle puppy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-remove-3/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s45-remove-3/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s45-remove-3/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Poodle puppy"
  },
  {
   "name": "s45-replace-6",
   "task": "Replace",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Replace the woman sitting at the desk with a raccoon sitting in her place, interacting with the laptop and looking at the sticky notes on the glass wall.",
   "focus": [
    "the woman sitting at the desk",
    "a raccoon"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-replace-6/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s45-replace-6/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s45-replace-6/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Raccoon at desk"
  },
  {
   "name": "s35-replace-4",
   "task": "Replace",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Replace the bulldog on the grass with a pot-bellied pig.",
   "focus": [
    "the bulldog on the grass",
    "a pot-bellied pig"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4874384-uhd_3840_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-replace-4/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-replace-4/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Pot-bellied pig"
  },
  {
   "name": "s45-replace-10",
   "task": "Replace",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Replace the white coffee cup with a stack of three colorful macarons.",
   "focus": [
    "the white coffee cup",
    "a stack of three colorful macarons"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-replace-10/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s45-replace-10/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s45-replace-10/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Macarons"
  },
  {
   "name": "s35-style-6",
   "task": "Style",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Convert the video into a Irasutoya style.",
   "focus": [
    "Irasutoya style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855934-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-6/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-style-6/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-style-6/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Irasutoya"
  },
  {
   "name": "s35-style-3",
   "task": "Style",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Convert the video into a Watercolor style.",
   "focus": [
    "Watercolor style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855029-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-3/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-style-3/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-style-3/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Watercolor"
  },
  {
   "name": "s35-style-7",
   "task": "Style",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Convert the video into a Jojo style.",
   "focus": [
    "Jojo style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3195531-uhd_3840_2160_25fps_resampled.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-7/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-style-7/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-style-7/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Jojo"
  },
  {
   "name": "s35-add-6",
   "task": "Add",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Add a small, red bow tie around the Corgi's neck.",
   "focus": [
    "a small, red bow tie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-add-6/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-add-6/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-add-6/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Red bow tie"
  },
  {
   "name": "s35-remove-0",
   "task": "Remove",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Remove the entire vase of flowers.",
   "focus": [
    "the entire vase of flowers"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1847910-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-remove-0/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-remove-0/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-remove-0/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Vase of flowers"
  },
  {
   "name": "s45-replace-1",
   "task": "Replace",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Replace the takeaway coffee cup in the foreground with a clear glass of water.",
   "focus": [
    "the takeaway coffee cup in the foreground",
    "a clear glass of water"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-replace-1/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s45-replace-1/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s45-replace-1/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Glass of water"
  },
  {
   "name": "s35-style-0",
   "task": "Style",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Convert the video into a Ghibli style.",
   "focus": [
    "Ghibli style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-0/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-style-0/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-style-0/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Ghibli"
  },
  {
   "name": "s20-add-4",
   "task": "Add",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Add a small pink paper boat floating on the water to the left of the duck.",
   "focus": [
    "a small pink paper boat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s20-add-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s20-add-4/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s20-add-4/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Pink paper boat"
  },
  {
   "name": "s45-add-1",
   "task": "Add",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Add a small, red dragon with wings perched on the desk next to the man.",
   "focus": [
    "a small, red dragon with wings"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-add-1/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s45-add-1/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s45-add-1/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Red dragon"
  },
  {
   "name": "s35-add-2",
   "task": "Add",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Add a gorilla on the left, standing and trying to copy the dance moves.",
   "focus": [
    "a gorilla"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-add-2/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-add-2/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-add-2/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Dancing gorilla"
  },
  {
   "name": "s35-replace-1",
   "task": "Replace",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Replace the German Shepherd dog with a panda sitting on the path.",
   "focus": [
    "the German Shepherd dog",
    "a panda"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4068820-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-1/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-replace-1/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-replace-1/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Dog to panda"
  },
  {
   "name": "s45-remove-9",
   "task": "Remove",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Remove the man in the green hoodie.",
   "focus": [
    "the man in the green hoodie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-remove-9/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s45-remove-9/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s45-remove-9/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Green hoodie"
  },
  {
   "name": "s45-style-8",
   "task": "Style",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Convert the video into a Ukiyo-e style.",
   "focus": [
    "Ukiyo-e style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-style-8/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s45-style-8/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s45-style-8/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Ukiyo-e"
  },
  {
   "name": "s35-replace-5",
   "task": "Replace",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Replace the red and white striped lighthouse in the background with an ancient stone watchtower.",
   "focus": [
    "the red and white striped lighthouse",
    "an ancient stone watchtower"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5081743-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-5/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-replace-5/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-replace-5/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Stone watchtower"
  },
  {
   "name": "s35-add-7",
   "task": "Add",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Add a colorful party hat on the boy's head.",
   "focus": [
    "a colorful party hat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-add-7/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-add-7/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-add-7/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Party hat"
  },
  {
   "name": "s45-remove-5",
   "task": "Remove",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Remove the coffee cup and saucer from the table.",
   "focus": [
    "the coffee cup and saucer"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-remove-5/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s45-remove-5/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s45-remove-5/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Cup and saucer"
  },
  {
   "name": "s20-style-1",
   "task": "Style",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Convert the video into a Van Gogh style.",
   "focus": [
    "Van Gogh style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s20-style-1/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s20-style-1/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s20-style-1/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Van Gogh"
  },
  {
   "name": "s45-add-7",
   "task": "Add",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Add a open pizza box and several empty energy drink cans on the desk.",
   "focus": [
    "a open pizza box and several empty energy drink cans"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5377684-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-add-7/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s45-add-7/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s45-add-7/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Pizza box and cans"
  },
  {
   "name": "s20-remove-4",
   "task": "Remove",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Remove the mallard duck from the water.",
   "focus": [
    "the mallard duck"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s20-remove-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s20-remove-4/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s20-remove-4/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Mallard duck"
  },
  {
   "name": "s35-remove-8",
   "task": "Remove",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Remove the chipmunk on the right.",
   "focus": [
    "the chipmunk on the right"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4704244-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-remove-8/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-remove-8/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-remove-8/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Chipmunk"
  },
  {
   "name": "s35-replace-3",
   "task": "Replace",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Replace the grey Weimaraner dog with a golden retriever.",
   "focus": [
    "the grey Weimaraner dog",
    "a golden retriever"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4747171-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-3/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-replace-3/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-replace-3/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Golden retriever"
  },
  {
   "name": "s35-replace-7",
   "task": "Replace",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Replace the woman sitting in the chair with an elderly man wearing headphones.",
   "focus": [
    "the woman sitting in the chair",
    "an elderly man wearing headphones"
   ],
   "clips": [
    [
     "Source video",
     "media/input/7275094-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-7/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-replace-7/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-replace-7/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Man with headphones"
  },
  {
   "name": "s35-style-2",
   "task": "Style",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Convert the video into a Sketch style.",
   "focus": [
    "Sketch style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/9631752-uhd_4096_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-2/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-style-2/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-style-2/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Sketch"
  },
  {
   "name": "s35-style-4",
   "task": "Style",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Convert the video into a Paper Cutting style.",
   "focus": [
    "Paper Cutting style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3254006-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-style-4/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-style-4/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Paper cutting"
  },
  {
   "name": "s35-add-5",
   "task": "Add",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Add a birthday cake with candles on the floor in front of the dogs.",
   "focus": [
    "a birthday cake with candles"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4772989-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-add-5/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-add-5/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-add-5/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Birthday cake"
  },
  {
   "name": "s45-add-5",
   "task": "Add",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Add a croissant on a small plate next to the coffee cup.",
   "focus": [
    "a croissant on a small plate"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-add-5/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s45-add-5/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s45-add-5/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Croissant"
  },
  {
   "name": "s35-remove-4",
   "task": "Remove",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Remove the woman on the left.",
   "focus": [
    "the woman on the left"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-remove-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-remove-4/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-remove-4/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Woman on the left"
  },
  {
   "name": "s45-remove-10",
   "task": "Remove",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Remove the young boy from the bed.",
   "focus": [
    "the young boy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-remove-10/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s45-remove-10/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s45-remove-10/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Young boy"
  },
  {
   "name": "s45-remove-3",
   "task": "Remove",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Remove the brown poodle puppy from the sofa.",
   "focus": [
    "the brown poodle puppy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-remove-3/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s45-remove-3/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s45-remove-3/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Poodle puppy"
  },
  {
   "name": "s45-replace-6",
   "task": "Replace",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Replace the woman sitting at the desk with a raccoon sitting in her place, interacting with the laptop and looking at the sticky notes on the glass wall.",
   "focus": [
    "the woman sitting at the desk",
    "a raccoon"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-replace-6/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s45-replace-6/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s45-replace-6/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Raccoon at desk"
  },
  {
   "name": "s35-replace-4",
   "task": "Replace",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Replace the bulldog on the grass with a pot-bellied pig.",
   "focus": [
    "the bulldog on the grass",
    "a pot-bellied pig"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4874384-uhd_3840_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-replace-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-replace-4/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-replace-4/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Pot-bellied pig"
  },
  {
   "name": "s45-replace-10",
   "task": "Replace",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Replace the white coffee cup with a stack of three colorful macarons.",
   "focus": [
    "the white coffee cup",
    "a stack of three colorful macarons"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-replace-10/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s45-replace-10/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s45-replace-10/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Macarons"
  },
  {
   "name": "s35-style-6",
   "task": "Style",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Convert the video into a Irasutoya style.",
   "focus": [
    "Irasutoya style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855934-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-6/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-style-6/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-style-6/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Irasutoya"
  },
  {
   "name": "s35-style-3",
   "task": "Style",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Convert the video into a Watercolor style.",
   "focus": [
    "Watercolor style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855029-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-3/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-style-3/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-style-3/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Watercolor"
  },
  {
   "name": "s35-style-7",
   "task": "Style",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Convert the video into a Jojo style.",
   "focus": [
    "Jojo style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3195531-uhd_3840_2160_25fps_resampled.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-7/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-style-7/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-style-7/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Jojo"
  },
  {
   "name": "s35-add-6",
   "task": "Add",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Add a small, red bow tie around the Corgi's neck.",
   "focus": [
    "a small, red bow tie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-add-6/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-add-6/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-add-6/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Red bow tie"
  },
  {
   "name": "s35-remove-0",
   "task": "Remove",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Remove the entire vase of flowers.",
   "focus": [
    "the entire vase of flowers"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1847910-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-remove-0/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-remove-0/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-remove-0/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Vase of flowers"
  },
  {
   "name": "s45-replace-1",
   "task": "Replace",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Replace the takeaway coffee cup in the foreground with a clear glass of water.",
   "focus": [
    "the takeaway coffee cup in the foreground",
    "a clear glass of water"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-replace-1/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s45-replace-1/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s45-replace-1/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Glass of water"
  },
  {
   "name": "s35-style-0",
   "task": "Style",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Convert the video into a Ghibli style.",
   "focus": [
    "Ghibli style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-style-0/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-style-0/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-style-0/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Ghibli"
  },
  {
   "name": "s20-add-4",
   "task": "Add",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Add a small pink paper boat floating on the water to the left of the duck.",
   "focus": [
    "a small pink paper boat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s20-add-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s20-add-4/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s20-add-4/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Pink paper boat"
  },
  {
   "name": "s45-add-1",
   "task": "Add",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Add a small, red dragon with wings perched on the desk next to the man.",
   "focus": [
    "a small, red dragon with wings"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s45-add-1/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s45-add-1/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s45-add-1/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Red dragon"
  },
  {
   "name": "s35-add-2",
   "task": "Add",
   "editor": "ReCo",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Add a gorilla on the left, standing and trying to copy the dance moves.",
   "focus": [
    "a gorilla"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/reco/s35-add-2/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/reco/s35-add-2/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/reco/s35-add-2/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Dancing gorilla"
  },
  {
   "name": "s35-replace-1",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Replace the German Shepherd dog with a panda sitting on the path.",
   "focus": [
    "the German Shepherd dog",
    "a panda"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4068820-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-1/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-replace-1/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-replace-1/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Dog to panda"
  },
  {
   "name": "s45-remove-9",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Remove the man in the green hoodie.",
   "focus": [
    "the man in the green hoodie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-remove-9/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s45-remove-9/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s45-remove-9/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Green hoodie"
  },
  {
   "name": "s45-style-8",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Convert the video into a Ukiyo-e style.",
   "focus": [
    "Ukiyo-e style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-style-8/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s45-style-8/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s45-style-8/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Ukiyo-e"
  },
  {
   "name": "s35-replace-5",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Replace the red and white striped lighthouse in the background with an ancient stone watchtower.",
   "focus": [
    "the red and white striped lighthouse",
    "an ancient stone watchtower"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5081743-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-5/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-replace-5/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-replace-5/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Stone watchtower"
  },
  {
   "name": "s35-add-7",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Add a colorful party hat on the boy's head.",
   "focus": [
    "a colorful party hat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-add-7/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-add-7/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-add-7/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Party hat"
  },
  {
   "name": "s45-remove-5",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Remove the coffee cup and saucer from the table.",
   "focus": [
    "the coffee cup and saucer"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-remove-5/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s45-remove-5/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s45-remove-5/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Cup and saucer"
  },
  {
   "name": "s20-style-1",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Convert the video into a Van Gogh style.",
   "focus": [
    "Van Gogh style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s20-style-1/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s20-style-1/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s20-style-1/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Van Gogh"
  },
  {
   "name": "s45-add-7",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Add a open pizza box and several empty energy drink cans on the desk.",
   "focus": [
    "a open pizza box and several empty energy drink cans"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5377684-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-add-7/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s45-add-7/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s45-add-7/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Pizza box and cans"
  },
  {
   "name": "s20-remove-4",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Remove the mallard duck from the water.",
   "focus": [
    "the mallard duck"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s20-remove-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s20-remove-4/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s20-remove-4/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Mallard duck"
  },
  {
   "name": "s35-remove-8",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Remove the chipmunk on the right.",
   "focus": [
    "the chipmunk on the right"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4704244-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-remove-8/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-remove-8/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-remove-8/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Chipmunk"
  },
  {
   "name": "s35-replace-3",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Replace the grey Weimaraner dog with a golden retriever.",
   "focus": [
    "the grey Weimaraner dog",
    "a golden retriever"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4747171-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-3/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-replace-3/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-replace-3/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Golden retriever"
  },
  {
   "name": "s35-replace-7",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Replace the woman sitting in the chair with an elderly man wearing headphones.",
   "focus": [
    "the woman sitting in the chair",
    "an elderly man wearing headphones"
   ],
   "clips": [
    [
     "Source video",
     "media/input/7275094-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-7/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-replace-7/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-replace-7/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Man with headphones"
  },
  {
   "name": "s35-style-2",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Convert the video into a Sketch style.",
   "focus": [
    "Sketch style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/9631752-uhd_4096_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-2/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-style-2/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-style-2/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Sketch"
  },
  {
   "name": "s35-style-4",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Convert the video into a Paper Cutting style.",
   "focus": [
    "Paper Cutting style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3254006-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-style-4/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-style-4/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Paper cutting"
  },
  {
   "name": "s35-add-5",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Add a birthday cake with candles on the floor in front of the dogs.",
   "focus": [
    "a birthday cake with candles"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4772989-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-add-5/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-add-5/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-add-5/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Birthday cake"
  },
  {
   "name": "s45-add-5",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Add a croissant on a small plate next to the coffee cup.",
   "focus": [
    "a croissant on a small plate"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-add-5/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s45-add-5/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s45-add-5/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Croissant"
  },
  {
   "name": "s35-remove-4",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Remove the woman on the left.",
   "focus": [
    "the woman on the left"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-remove-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-remove-4/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-remove-4/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Woman on the left"
  },
  {
   "name": "s45-remove-10",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Remove the young boy from the bed.",
   "focus": [
    "the young boy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-remove-10/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s45-remove-10/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s45-remove-10/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Young boy"
  },
  {
   "name": "s45-remove-3",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Remove the brown poodle puppy from the sofa.",
   "focus": [
    "the brown poodle puppy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-remove-3/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s45-remove-3/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s45-remove-3/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Poodle puppy"
  },
  {
   "name": "s45-replace-6",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Replace the woman sitting at the desk with a raccoon sitting in her place, interacting with the laptop and looking at the sticky notes on the glass wall.",
   "focus": [
    "the woman sitting at the desk",
    "a raccoon"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-replace-6/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s45-replace-6/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s45-replace-6/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Raccoon at desk"
  },
  {
   "name": "s35-replace-4",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Replace the bulldog on the grass with a pot-bellied pig.",
   "focus": [
    "the bulldog on the grass",
    "a pot-bellied pig"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4874384-uhd_3840_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-replace-4/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-replace-4/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Pot-bellied pig"
  },
  {
   "name": "s45-replace-10",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Replace the white coffee cup with a stack of three colorful macarons.",
   "focus": [
    "the white coffee cup",
    "a stack of three colorful macarons"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-replace-10/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s45-replace-10/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s45-replace-10/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Macarons"
  },
  {
   "name": "s35-style-6",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Convert the video into a Irasutoya style.",
   "focus": [
    "Irasutoya style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855934-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-6/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-style-6/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-style-6/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Irasutoya"
  },
  {
   "name": "s35-style-3",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Convert the video into a Watercolor style.",
   "focus": [
    "Watercolor style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855029-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-3/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-style-3/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-style-3/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Watercolor"
  },
  {
   "name": "s35-style-7",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Convert the video into a Jojo style.",
   "focus": [
    "Jojo style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3195531-uhd_3840_2160_25fps_resampled.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-7/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-style-7/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-style-7/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Jojo"
  },
  {
   "name": "s35-add-6",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Add a small, red bow tie around the Corgi's neck.",
   "focus": [
    "a small, red bow tie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-add-6/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-add-6/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-add-6/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Red bow tie"
  },
  {
   "name": "s35-remove-0",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Remove the entire vase of flowers.",
   "focus": [
    "the entire vase of flowers"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1847910-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-remove-0/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-remove-0/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-remove-0/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Vase of flowers"
  },
  {
   "name": "s45-replace-1",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Replace the takeaway coffee cup in the foreground with a clear glass of water.",
   "focus": [
    "the takeaway coffee cup in the foreground",
    "a clear glass of water"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-replace-1/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s45-replace-1/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s45-replace-1/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Glass of water"
  },
  {
   "name": "s35-style-0",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Convert the video into a Ghibli style.",
   "focus": [
    "Ghibli style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-0/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-style-0/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-style-0/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Ghibli"
  },
  {
   "name": "s20-add-4",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Add a small pink paper boat floating on the water to the left of the duck.",
   "focus": [
    "a small pink paper boat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s20-add-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s20-add-4/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s20-add-4/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Pink paper boat"
  },
  {
   "name": "s45-add-1",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Add a small, red dragon with wings perched on the desk next to the man.",
   "focus": [
    "a small, red dragon with wings"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-add-1/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s45-add-1/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s45-add-1/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Red dragon"
  },
  {
   "name": "s35-add-2",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Add a gorilla on the left, standing and trying to copy the dance moves.",
   "focus": [
    "a gorilla"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-add-2/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-add-2/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-add-2/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Dancing gorilla"
  },
  {
   "name": "s35-replace-1",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Replace the German Shepherd dog with a panda sitting on the path.",
   "focus": [
    "the German Shepherd dog",
    "a panda"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4068820-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-1/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-replace-1/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-replace-1/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Dog to panda"
  },
  {
   "name": "s45-remove-9",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Remove the man in the green hoodie.",
   "focus": [
    "the man in the green hoodie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-remove-9/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s45-remove-9/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s45-remove-9/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Green hoodie"
  },
  {
   "name": "s45-style-8",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Convert the video into a Ukiyo-e style.",
   "focus": [
    "Ukiyo-e style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-style-8/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s45-style-8/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s45-style-8/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Ukiyo-e"
  },
  {
   "name": "s35-replace-5",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Replace the red and white striped lighthouse in the background with an ancient stone watchtower.",
   "focus": [
    "the red and white striped lighthouse",
    "an ancient stone watchtower"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5081743-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-5/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-replace-5/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-replace-5/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Stone watchtower"
  },
  {
   "name": "s35-add-7",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Add a colorful party hat on the boy's head.",
   "focus": [
    "a colorful party hat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-add-7/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-add-7/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-add-7/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Party hat"
  },
  {
   "name": "s45-remove-5",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Remove the coffee cup and saucer from the table.",
   "focus": [
    "the coffee cup and saucer"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-remove-5/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s45-remove-5/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s45-remove-5/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Cup and saucer"
  },
  {
   "name": "s20-style-1",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Convert the video into a Van Gogh style.",
   "focus": [
    "Van Gogh style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s20-style-1/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s20-style-1/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s20-style-1/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Van Gogh"
  },
  {
   "name": "s45-add-7",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Add a open pizza box and several empty energy drink cans on the desk.",
   "focus": [
    "a open pizza box and several empty energy drink cans"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5377684-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-add-7/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s45-add-7/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s45-add-7/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Pizza box and cans"
  },
  {
   "name": "s20-remove-4",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Remove the mallard duck from the water.",
   "focus": [
    "the mallard duck"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s20-remove-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s20-remove-4/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s20-remove-4/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Mallard duck"
  },
  {
   "name": "s35-remove-8",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Remove the chipmunk on the right.",
   "focus": [
    "the chipmunk on the right"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4704244-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-remove-8/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-remove-8/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-remove-8/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Chipmunk"
  },
  {
   "name": "s35-replace-3",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Replace the grey Weimaraner dog with a golden retriever.",
   "focus": [
    "the grey Weimaraner dog",
    "a golden retriever"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4747171-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-3/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-replace-3/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-replace-3/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Golden retriever"
  },
  {
   "name": "s35-replace-7",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Replace the woman sitting in the chair with an elderly man wearing headphones.",
   "focus": [
    "the woman sitting in the chair",
    "an elderly man wearing headphones"
   ],
   "clips": [
    [
     "Source video",
     "media/input/7275094-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-7/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-replace-7/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-replace-7/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Man with headphones"
  },
  {
   "name": "s35-style-2",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Convert the video into a Sketch style.",
   "focus": [
    "Sketch style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/9631752-uhd_4096_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-2/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-style-2/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-style-2/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Sketch"
  },
  {
   "name": "s35-style-4",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Convert the video into a Paper Cutting style.",
   "focus": [
    "Paper Cutting style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3254006-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-style-4/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-style-4/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Paper cutting"
  },
  {
   "name": "s35-add-5",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Add a birthday cake with candles on the floor in front of the dogs.",
   "focus": [
    "a birthday cake with candles"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4772989-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-add-5/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-add-5/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-add-5/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Birthday cake"
  },
  {
   "name": "s45-add-5",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Add a croissant on a small plate next to the coffee cup.",
   "focus": [
    "a croissant on a small plate"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-add-5/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s45-add-5/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s45-add-5/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Croissant"
  },
  {
   "name": "s35-remove-4",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Remove the woman on the left.",
   "focus": [
    "the woman on the left"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-remove-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-remove-4/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-remove-4/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Woman on the left"
  },
  {
   "name": "s45-remove-10",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Remove the young boy from the bed.",
   "focus": [
    "the young boy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-remove-10/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s45-remove-10/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s45-remove-10/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Young boy"
  },
  {
   "name": "s45-remove-3",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Remove the brown poodle puppy from the sofa.",
   "focus": [
    "the brown poodle puppy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-remove-3/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s45-remove-3/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s45-remove-3/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Poodle puppy"
  },
  {
   "name": "s45-replace-6",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Replace the woman sitting at the desk with a raccoon sitting in her place, interacting with the laptop and looking at the sticky notes on the glass wall.",
   "focus": [
    "the woman sitting at the desk",
    "a raccoon"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-replace-6/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s45-replace-6/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s45-replace-6/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Raccoon at desk"
  },
  {
   "name": "s35-replace-4",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Replace the bulldog on the grass with a pot-bellied pig.",
   "focus": [
    "the bulldog on the grass",
    "a pot-bellied pig"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4874384-uhd_3840_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-replace-4/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-replace-4/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Pot-bellied pig"
  },
  {
   "name": "s45-replace-10",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Replace the white coffee cup with a stack of three colorful macarons.",
   "focus": [
    "the white coffee cup",
    "a stack of three colorful macarons"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-replace-10/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s45-replace-10/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s45-replace-10/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Macarons"
  },
  {
   "name": "s35-style-6",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Convert the video into a Irasutoya style.",
   "focus": [
    "Irasutoya style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855934-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-6/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-style-6/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-style-6/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Irasutoya"
  },
  {
   "name": "s35-style-3",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Convert the video into a Watercolor style.",
   "focus": [
    "Watercolor style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855029-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-3/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-style-3/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-style-3/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Watercolor"
  },
  {
   "name": "s35-style-7",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Convert the video into a Jojo style.",
   "focus": [
    "Jojo style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3195531-uhd_3840_2160_25fps_resampled.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-7/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-style-7/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-style-7/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Jojo"
  },
  {
   "name": "s35-add-6",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Add a small, red bow tie around the Corgi's neck.",
   "focus": [
    "a small, red bow tie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-add-6/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-add-6/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-add-6/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Red bow tie"
  },
  {
   "name": "s35-remove-0",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Remove the entire vase of flowers.",
   "focus": [
    "the entire vase of flowers"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1847910-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-remove-0/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-remove-0/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-remove-0/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Vase of flowers"
  },
  {
   "name": "s45-replace-1",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Replace the takeaway coffee cup in the foreground with a clear glass of water.",
   "focus": [
    "the takeaway coffee cup in the foreground",
    "a clear glass of water"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-replace-1/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s45-replace-1/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s45-replace-1/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Glass of water"
  },
  {
   "name": "s35-style-0",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Convert the video into a Ghibli style.",
   "focus": [
    "Ghibli style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-0/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-style-0/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-style-0/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Ghibli"
  },
  {
   "name": "s20-add-4",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Add a small pink paper boat floating on the water to the left of the duck.",
   "focus": [
    "a small pink paper boat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s20-add-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s20-add-4/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s20-add-4/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Pink paper boat"
  },
  {
   "name": "s45-add-1",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Add a small, red dragon with wings perched on the desk next to the man.",
   "focus": [
    "a small, red dragon with wings"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-add-1/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s45-add-1/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s45-add-1/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Red dragon"
  },
  {
   "name": "s35-add-2",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Add a gorilla on the left, standing and trying to copy the dance moves.",
   "focus": [
    "a gorilla"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-add-2/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/videocof/s35-add-2/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/videocof/s35-add-2/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Dancing gorilla"
  },
  {
   "name": "s35-replace-1",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Replace the German Shepherd dog with a panda sitting on the path.",
   "focus": [
    "the German Shepherd dog",
    "a panda"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4068820-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-1/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-replace-1/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-replace-1/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Dog to panda"
  },
  {
   "name": "s45-remove-9",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Remove the man in the green hoodie.",
   "focus": [
    "the man in the green hoodie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-remove-9/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s45-remove-9/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s45-remove-9/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Green hoodie"
  },
  {
   "name": "s45-style-8",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Convert the video into a Ukiyo-e style.",
   "focus": [
    "Ukiyo-e style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-style-8/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s45-style-8/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s45-style-8/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Ukiyo-e"
  },
  {
   "name": "s35-replace-5",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Replace the red and white striped lighthouse in the background with an ancient stone watchtower.",
   "focus": [
    "the red and white striped lighthouse",
    "an ancient stone watchtower"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5081743-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-5/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-replace-5/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-replace-5/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Stone watchtower"
  },
  {
   "name": "s35-add-7",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Add a colorful party hat on the boy's head.",
   "focus": [
    "a colorful party hat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-add-7/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-add-7/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-add-7/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Party hat"
  },
  {
   "name": "s45-remove-5",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Remove the coffee cup and saucer from the table.",
   "focus": [
    "the coffee cup and saucer"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-remove-5/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s45-remove-5/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s45-remove-5/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Cup and saucer"
  },
  {
   "name": "s20-style-1",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Convert the video into a Van Gogh style.",
   "focus": [
    "Van Gogh style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s20-style-1/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s20-style-1/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s20-style-1/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Van Gogh"
  },
  {
   "name": "s45-add-7",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Add a open pizza box and several empty energy drink cans on the desk.",
   "focus": [
    "a open pizza box and several empty energy drink cans"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5377684-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-add-7/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s45-add-7/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s45-add-7/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Pizza box and cans"
  },
  {
   "name": "s20-remove-4",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Remove the mallard duck from the water.",
   "focus": [
    "the mallard duck"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s20-remove-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s20-remove-4/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s20-remove-4/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Mallard duck"
  },
  {
   "name": "s35-remove-8",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Remove the chipmunk on the right.",
   "focus": [
    "the chipmunk on the right"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4704244-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-remove-8/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-remove-8/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-remove-8/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Chipmunk"
  },
  {
   "name": "s35-replace-3",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Replace the grey Weimaraner dog with a golden retriever.",
   "focus": [
    "the grey Weimaraner dog",
    "a golden retriever"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4747171-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-3/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-replace-3/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-replace-3/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Golden retriever"
  },
  {
   "name": "s35-replace-7",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Replace the woman sitting in the chair with an elderly man wearing headphones.",
   "focus": [
    "the woman sitting in the chair",
    "an elderly man wearing headphones"
   ],
   "clips": [
    [
     "Source video",
     "media/input/7275094-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-7/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-replace-7/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-replace-7/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Man with headphones"
  },
  {
   "name": "s35-style-2",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Convert the video into a Sketch style.",
   "focus": [
    "Sketch style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/9631752-uhd_4096_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-2/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-style-2/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-style-2/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Sketch"
  },
  {
   "name": "s35-style-4",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Convert the video into a Paper Cutting style.",
   "focus": [
    "Paper Cutting style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3254006-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-style-4/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-style-4/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Paper cutting"
  },
  {
   "name": "s35-add-5",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Add a birthday cake with candles on the floor in front of the dogs.",
   "focus": [
    "a birthday cake with candles"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4772989-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-add-5/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-add-5/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-add-5/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Birthday cake"
  },
  {
   "name": "s45-add-5",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Add a croissant on a small plate next to the coffee cup.",
   "focus": [
    "a croissant on a small plate"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-add-5/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s45-add-5/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s45-add-5/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Croissant"
  },
  {
   "name": "s35-remove-4",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Remove the woman on the left.",
   "focus": [
    "the woman on the left"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-remove-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-remove-4/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-remove-4/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Woman on the left"
  },
  {
   "name": "s45-remove-10",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Remove the young boy from the bed.",
   "focus": [
    "the young boy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-remove-10/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s45-remove-10/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s45-remove-10/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Young boy"
  },
  {
   "name": "s45-remove-3",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Remove the brown poodle puppy from the sofa.",
   "focus": [
    "the brown poodle puppy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-remove-3/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s45-remove-3/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s45-remove-3/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Poodle puppy"
  },
  {
   "name": "s45-replace-6",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Replace the woman sitting at the desk with a raccoon sitting in her place, interacting with the laptop and looking at the sticky notes on the glass wall.",
   "focus": [
    "the woman sitting at the desk",
    "a raccoon"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-replace-6/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s45-replace-6/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s45-replace-6/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Raccoon at desk"
  },
  {
   "name": "s35-replace-4",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Replace the bulldog on the grass with a pot-bellied pig.",
   "focus": [
    "the bulldog on the grass",
    "a pot-bellied pig"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4874384-uhd_3840_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-replace-4/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-replace-4/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Pot-bellied pig"
  },
  {
   "name": "s45-replace-10",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Replace the white coffee cup with a stack of three colorful macarons.",
   "focus": [
    "the white coffee cup",
    "a stack of three colorful macarons"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-replace-10/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s45-replace-10/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s45-replace-10/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Macarons"
  },
  {
   "name": "s35-style-6",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Convert the video into a Irasutoya style.",
   "focus": [
    "Irasutoya style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855934-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-6/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-style-6/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-style-6/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Irasutoya"
  },
  {
   "name": "s35-style-3",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Convert the video into a Watercolor style.",
   "focus": [
    "Watercolor style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855029-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-3/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-style-3/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-style-3/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Watercolor"
  },
  {
   "name": "s35-style-7",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Convert the video into a Jojo style.",
   "focus": [
    "Jojo style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3195531-uhd_3840_2160_25fps_resampled.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-7/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-style-7/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-style-7/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Jojo"
  },
  {
   "name": "s35-add-6",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Add a small, red bow tie around the Corgi's neck.",
   "focus": [
    "a small, red bow tie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-add-6/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-add-6/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-add-6/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Red bow tie"
  },
  {
   "name": "s35-remove-0",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Remove the entire vase of flowers.",
   "focus": [
    "the entire vase of flowers"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1847910-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-remove-0/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-remove-0/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-remove-0/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Vase of flowers"
  },
  {
   "name": "s45-replace-1",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Replace the takeaway coffee cup in the foreground with a clear glass of water.",
   "focus": [
    "the takeaway coffee cup in the foreground",
    "a clear glass of water"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-replace-1/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s45-replace-1/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s45-replace-1/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Glass of water"
  },
  {
   "name": "s35-style-0",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Convert the video into a Ghibli style.",
   "focus": [
    "Ghibli style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-0/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-style-0/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-style-0/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Ghibli"
  },
  {
   "name": "s20-add-4",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Add a small pink paper boat floating on the water to the left of the duck.",
   "focus": [
    "a small pink paper boat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s20-add-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s20-add-4/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s20-add-4/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Pink paper boat"
  },
  {
   "name": "s45-add-1",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Add a small, red dragon with wings perched on the desk next to the man.",
   "focus": [
    "a small, red dragon with wings"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-add-1/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s45-add-1/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s45-add-1/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Red dragon"
  },
  {
   "name": "s35-add-2",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Add a gorilla on the left, standing and trying to copy the dance moves.",
   "focus": [
    "a gorilla"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-add-2/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-add-2/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-add-2/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Dancing gorilla"
  },
  {
   "name": "s35-replace-1",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Replace the German Shepherd dog with a panda sitting on the path.",
   "focus": [
    "the German Shepherd dog",
    "a panda"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4068820-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-1/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-replace-1/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-replace-1/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Dog to panda"
  },
  {
   "name": "s45-remove-9",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Remove the man in the green hoodie.",
   "focus": [
    "the man in the green hoodie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-remove-9/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s45-remove-9/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s45-remove-9/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Green hoodie"
  },
  {
   "name": "s45-style-8",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Convert the video into a Ukiyo-e style.",
   "focus": [
    "Ukiyo-e style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-style-8/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s45-style-8/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s45-style-8/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Ukiyo-e"
  },
  {
   "name": "s35-replace-5",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Replace the red and white striped lighthouse in the background with an ancient stone watchtower.",
   "focus": [
    "the red and white striped lighthouse",
    "an ancient stone watchtower"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5081743-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-5/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-replace-5/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-replace-5/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Stone watchtower"
  },
  {
   "name": "s35-add-7",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Add a colorful party hat on the boy's head.",
   "focus": [
    "a colorful party hat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-add-7/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-add-7/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-add-7/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Party hat"
  },
  {
   "name": "s45-remove-5",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Remove the coffee cup and saucer from the table.",
   "focus": [
    "the coffee cup and saucer"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-remove-5/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s45-remove-5/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s45-remove-5/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Cup and saucer"
  },
  {
   "name": "s20-style-1",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Convert the video into a Van Gogh style.",
   "focus": [
    "Van Gogh style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s20-style-1/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s20-style-1/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s20-style-1/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Van Gogh"
  },
  {
   "name": "s45-add-7",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Add a open pizza box and several empty energy drink cans on the desk.",
   "focus": [
    "a open pizza box and several empty energy drink cans"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5377684-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-add-7/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s45-add-7/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s45-add-7/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Pizza box and cans"
  },
  {
   "name": "s20-remove-4",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Remove the mallard duck from the water.",
   "focus": [
    "the mallard duck"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s20-remove-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s20-remove-4/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s20-remove-4/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Mallard duck"
  },
  {
   "name": "s35-remove-8",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Remove the chipmunk on the right.",
   "focus": [
    "the chipmunk on the right"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4704244-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-remove-8/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-remove-8/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-remove-8/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Chipmunk"
  },
  {
   "name": "s35-replace-3",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Replace the grey Weimaraner dog with a golden retriever.",
   "focus": [
    "the grey Weimaraner dog",
    "a golden retriever"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4747171-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-3/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-replace-3/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-replace-3/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Golden retriever"
  },
  {
   "name": "s35-replace-7",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Replace the woman sitting in the chair with an elderly man wearing headphones.",
   "focus": [
    "the woman sitting in the chair",
    "an elderly man wearing headphones"
   ],
   "clips": [
    [
     "Source video",
     "media/input/7275094-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-7/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-replace-7/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-replace-7/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Man with headphones"
  },
  {
   "name": "s35-style-2",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Convert the video into a Sketch style.",
   "focus": [
    "Sketch style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/9631752-uhd_4096_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-2/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-style-2/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-style-2/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Sketch"
  },
  {
   "name": "s35-style-4",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Convert the video into a Paper Cutting style.",
   "focus": [
    "Paper Cutting style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3254006-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-style-4/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-style-4/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Paper cutting"
  },
  {
   "name": "s35-add-5",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Add a birthday cake with candles on the floor in front of the dogs.",
   "focus": [
    "a birthday cake with candles"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4772989-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-add-5/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-add-5/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-add-5/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Birthday cake"
  },
  {
   "name": "s45-add-5",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Add a croissant on a small plate next to the coffee cup.",
   "focus": [
    "a croissant on a small plate"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-add-5/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s45-add-5/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s45-add-5/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Croissant"
  },
  {
   "name": "s35-remove-4",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Remove the woman on the left.",
   "focus": [
    "the woman on the left"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-remove-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-remove-4/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-remove-4/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Woman on the left"
  },
  {
   "name": "s45-remove-10",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Remove the young boy from the bed.",
   "focus": [
    "the young boy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-remove-10/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s45-remove-10/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s45-remove-10/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Young boy"
  },
  {
   "name": "s45-remove-3",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Remove the brown poodle puppy from the sofa.",
   "focus": [
    "the brown poodle puppy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-remove-3/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s45-remove-3/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s45-remove-3/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Poodle puppy"
  },
  {
   "name": "s45-replace-6",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Replace the woman sitting at the desk with a raccoon sitting in her place, interacting with the laptop and looking at the sticky notes on the glass wall.",
   "focus": [
    "the woman sitting at the desk",
    "a raccoon"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-replace-6/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s45-replace-6/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s45-replace-6/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Raccoon at desk"
  },
  {
   "name": "s35-replace-4",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Replace the bulldog on the grass with a pot-bellied pig.",
   "focus": [
    "the bulldog on the grass",
    "a pot-bellied pig"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4874384-uhd_3840_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-replace-4/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-replace-4/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Pot-bellied pig"
  },
  {
   "name": "s45-replace-10",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Replace the white coffee cup with a stack of three colorful macarons.",
   "focus": [
    "the white coffee cup",
    "a stack of three colorful macarons"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-replace-10/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s45-replace-10/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s45-replace-10/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Macarons"
  },
  {
   "name": "s35-style-6",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Convert the video into a Irasutoya style.",
   "focus": [
    "Irasutoya style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855934-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-6/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-style-6/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-style-6/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Irasutoya"
  },
  {
   "name": "s35-style-3",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Convert the video into a Watercolor style.",
   "focus": [
    "Watercolor style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855029-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-3/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-style-3/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-style-3/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Watercolor"
  },
  {
   "name": "s35-style-7",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Convert the video into a Jojo style.",
   "focus": [
    "Jojo style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3195531-uhd_3840_2160_25fps_resampled.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-7/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-style-7/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-style-7/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Jojo"
  },
  {
   "name": "s35-add-6",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Add a small, red bow tie around the Corgi's neck.",
   "focus": [
    "a small, red bow tie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-add-6/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-add-6/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-add-6/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Red bow tie"
  },
  {
   "name": "s35-remove-0",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Remove the entire vase of flowers.",
   "focus": [
    "the entire vase of flowers"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1847910-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-remove-0/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-remove-0/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-remove-0/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Vase of flowers"
  },
  {
   "name": "s45-replace-1",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Replace the takeaway coffee cup in the foreground with a clear glass of water.",
   "focus": [
    "the takeaway coffee cup in the foreground",
    "a clear glass of water"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-replace-1/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s45-replace-1/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s45-replace-1/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Glass of water"
  },
  {
   "name": "s35-style-0",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Convert the video into a Ghibli style.",
   "focus": [
    "Ghibli style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-0/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-style-0/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-style-0/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Ghibli"
  },
  {
   "name": "s20-add-4",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Add a small pink paper boat floating on the water to the left of the duck.",
   "focus": [
    "a small pink paper boat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s20-add-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s20-add-4/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s20-add-4/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Pink paper boat"
  },
  {
   "name": "s45-add-1",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Add a small, red dragon with wings perched on the desk next to the man.",
   "focus": [
    "a small, red dragon with wings"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-add-1/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s45-add-1/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s45-add-1/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Red dragon"
  },
  {
   "name": "s35-add-2",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Add a gorilla on the left, standing and trying to copy the dance moves.",
   "focus": [
    "a gorilla"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-add-2/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/videocof/s35-add-2/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/videocof/s35-add-2/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Dancing gorilla"
  },
  {
   "name": "s35-replace-1",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Replace the German Shepherd dog with a panda sitting on the path.",
   "focus": [
    "the German Shepherd dog",
    "a panda"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4068820-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-1/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-replace-1/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-replace-1/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Dog to panda"
  },
  {
   "name": "s45-remove-9",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Remove the man in the green hoodie.",
   "focus": [
    "the man in the green hoodie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-remove-9/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s45-remove-9/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s45-remove-9/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Green hoodie"
  },
  {
   "name": "s45-style-8",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Convert the video into a Ukiyo-e style.",
   "focus": [
    "Ukiyo-e style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-style-8/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s45-style-8/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s45-style-8/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Ukiyo-e"
  },
  {
   "name": "s35-replace-5",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Replace the red and white striped lighthouse in the background with an ancient stone watchtower.",
   "focus": [
    "the red and white striped lighthouse",
    "an ancient stone watchtower"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5081743-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-5/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-replace-5/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-replace-5/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Stone watchtower"
  },
  {
   "name": "s35-add-7",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Add a colorful party hat on the boy's head.",
   "focus": [
    "a colorful party hat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-add-7/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-add-7/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-add-7/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Party hat"
  },
  {
   "name": "s45-remove-5",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Remove the coffee cup and saucer from the table.",
   "focus": [
    "the coffee cup and saucer"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-remove-5/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s45-remove-5/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s45-remove-5/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Cup and saucer"
  },
  {
   "name": "s20-style-1",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Convert the video into a Van Gogh style.",
   "focus": [
    "Van Gogh style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s20-style-1/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s20-style-1/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s20-style-1/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Van Gogh"
  },
  {
   "name": "s45-add-7",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Add a open pizza box and several empty energy drink cans on the desk.",
   "focus": [
    "a open pizza box and several empty energy drink cans"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5377684-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-add-7/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s45-add-7/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s45-add-7/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Pizza box and cans"
  },
  {
   "name": "s20-remove-4",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Remove the mallard duck from the water.",
   "focus": [
    "the mallard duck"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s20-remove-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s20-remove-4/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s20-remove-4/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Mallard duck"
  },
  {
   "name": "s35-remove-8",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Remove the chipmunk on the right.",
   "focus": [
    "the chipmunk on the right"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4704244-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-remove-8/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-remove-8/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-remove-8/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Chipmunk"
  },
  {
   "name": "s35-replace-3",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Replace the grey Weimaraner dog with a golden retriever.",
   "focus": [
    "the grey Weimaraner dog",
    "a golden retriever"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4747171-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-3/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-replace-3/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-replace-3/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Golden retriever"
  },
  {
   "name": "s35-replace-7",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Replace the woman sitting in the chair with an elderly man wearing headphones.",
   "focus": [
    "the woman sitting in the chair",
    "an elderly man wearing headphones"
   ],
   "clips": [
    [
     "Source video",
     "media/input/7275094-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-7/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-replace-7/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-replace-7/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Man with headphones"
  },
  {
   "name": "s35-style-2",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Convert the video into a Sketch style.",
   "focus": [
    "Sketch style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/9631752-uhd_4096_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-2/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-style-2/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-style-2/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Sketch"
  },
  {
   "name": "s35-style-4",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Convert the video into a Paper Cutting style.",
   "focus": [
    "Paper Cutting style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3254006-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-style-4/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-style-4/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Paper cutting"
  },
  {
   "name": "s35-add-5",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Add a birthday cake with candles on the floor in front of the dogs.",
   "focus": [
    "a birthday cake with candles"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4772989-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-add-5/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-add-5/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-add-5/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Birthday cake"
  },
  {
   "name": "s45-add-5",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Add a croissant on a small plate next to the coffee cup.",
   "focus": [
    "a croissant on a small plate"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-add-5/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s45-add-5/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s45-add-5/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Croissant"
  },
  {
   "name": "s35-remove-4",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Remove the woman on the left.",
   "focus": [
    "the woman on the left"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-remove-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-remove-4/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-remove-4/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Woman on the left"
  },
  {
   "name": "s45-remove-10",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Remove the young boy from the bed.",
   "focus": [
    "the young boy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-remove-10/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s45-remove-10/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s45-remove-10/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Young boy"
  },
  {
   "name": "s45-remove-3",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Remove the brown poodle puppy from the sofa.",
   "focus": [
    "the brown poodle puppy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-remove-3/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s45-remove-3/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s45-remove-3/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Poodle puppy"
  },
  {
   "name": "s45-replace-6",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Replace the woman sitting at the desk with a raccoon sitting in her place, interacting with the laptop and looking at the sticky notes on the glass wall.",
   "focus": [
    "the woman sitting at the desk",
    "a raccoon"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-replace-6/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s45-replace-6/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s45-replace-6/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Raccoon at desk"
  },
  {
   "name": "s35-replace-4",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Replace the bulldog on the grass with a pot-bellied pig.",
   "focus": [
    "the bulldog on the grass",
    "a pot-bellied pig"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4874384-uhd_3840_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-replace-4/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-replace-4/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Pot-bellied pig"
  },
  {
   "name": "s45-replace-10",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Replace the white coffee cup with a stack of three colorful macarons.",
   "focus": [
    "the white coffee cup",
    "a stack of three colorful macarons"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-replace-10/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s45-replace-10/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s45-replace-10/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Macarons"
  },
  {
   "name": "s35-style-6",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Convert the video into a Irasutoya style.",
   "focus": [
    "Irasutoya style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855934-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-6/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-style-6/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-style-6/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Irasutoya"
  },
  {
   "name": "s35-style-3",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Convert the video into a Watercolor style.",
   "focus": [
    "Watercolor style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855029-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-3/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-style-3/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-style-3/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Watercolor"
  },
  {
   "name": "s35-style-7",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Convert the video into a Jojo style.",
   "focus": [
    "Jojo style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3195531-uhd_3840_2160_25fps_resampled.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-7/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-style-7/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-style-7/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Jojo"
  },
  {
   "name": "s35-add-6",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Add a small, red bow tie around the Corgi's neck.",
   "focus": [
    "a small, red bow tie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-add-6/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-add-6/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-add-6/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Red bow tie"
  },
  {
   "name": "s35-remove-0",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Remove the entire vase of flowers.",
   "focus": [
    "the entire vase of flowers"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1847910-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-remove-0/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-remove-0/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-remove-0/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Vase of flowers"
  },
  {
   "name": "s45-replace-1",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Replace the takeaway coffee cup in the foreground with a clear glass of water.",
   "focus": [
    "the takeaway coffee cup in the foreground",
    "a clear glass of water"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-replace-1/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s45-replace-1/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s45-replace-1/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Glass of water"
  },
  {
   "name": "s35-style-0",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Convert the video into a Ghibli style.",
   "focus": [
    "Ghibli style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-0/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-style-0/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-style-0/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Ghibli"
  },
  {
   "name": "s20-add-4",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Add a small pink paper boat floating on the water to the left of the duck.",
   "focus": [
    "a small pink paper boat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s20-add-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s20-add-4/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s20-add-4/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Pink paper boat"
  },
  {
   "name": "s45-add-1",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Add a small, red dragon with wings perched on the desk next to the man.",
   "focus": [
    "a small, red dragon with wings"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-add-1/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s45-add-1/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s45-add-1/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Red dragon"
  },
  {
   "name": "s35-add-2",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Add a gorilla on the left, standing and trying to copy the dance moves.",
   "focus": [
    "a gorilla"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-add-2/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-add-2/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-add-2/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Dancing gorilla"
  },
  {
   "name": "s35-replace-1",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Replace the German Shepherd dog with a panda sitting on the path.",
   "focus": [
    "the German Shepherd dog",
    "a panda"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4068820-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-1/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-replace-1/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-replace-1/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Dog to panda"
  },
  {
   "name": "s45-remove-9",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Remove the man in the green hoodie.",
   "focus": [
    "the man in the green hoodie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-remove-9/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s45-remove-9/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s45-remove-9/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Green hoodie"
  },
  {
   "name": "s45-style-8",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Convert the video into a Ukiyo-e style.",
   "focus": [
    "Ukiyo-e style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-style-8/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s45-style-8/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s45-style-8/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Ukiyo-e"
  },
  {
   "name": "s35-replace-5",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Replace the red and white striped lighthouse in the background with an ancient stone watchtower.",
   "focus": [
    "the red and white striped lighthouse",
    "an ancient stone watchtower"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5081743-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-5/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-replace-5/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-replace-5/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Stone watchtower"
  },
  {
   "name": "s35-add-7",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Add a colorful party hat on the boy's head.",
   "focus": [
    "a colorful party hat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-add-7/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-add-7/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-add-7/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Party hat"
  },
  {
   "name": "s45-remove-5",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Remove the coffee cup and saucer from the table.",
   "focus": [
    "the coffee cup and saucer"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-remove-5/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s45-remove-5/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s45-remove-5/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Cup and saucer"
  },
  {
   "name": "s20-style-1",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Convert the video into a Van Gogh style.",
   "focus": [
    "Van Gogh style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s20-style-1/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s20-style-1/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s20-style-1/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Van Gogh"
  },
  {
   "name": "s45-add-7",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Add a open pizza box and several empty energy drink cans on the desk.",
   "focus": [
    "a open pizza box and several empty energy drink cans"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5377684-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-add-7/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s45-add-7/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s45-add-7/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Pizza box and cans"
  },
  {
   "name": "s20-remove-4",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Remove the mallard duck from the water.",
   "focus": [
    "the mallard duck"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s20-remove-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s20-remove-4/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s20-remove-4/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Mallard duck"
  },
  {
   "name": "s35-remove-8",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Remove the chipmunk on the right.",
   "focus": [
    "the chipmunk on the right"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4704244-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-remove-8/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-remove-8/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-remove-8/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Chipmunk"
  },
  {
   "name": "s35-replace-3",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Replace the grey Weimaraner dog with a golden retriever.",
   "focus": [
    "the grey Weimaraner dog",
    "a golden retriever"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4747171-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-3/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-replace-3/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-replace-3/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Golden retriever"
  },
  {
   "name": "s35-replace-7",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Replace the woman sitting in the chair with an elderly man wearing headphones.",
   "focus": [
    "the woman sitting in the chair",
    "an elderly man wearing headphones"
   ],
   "clips": [
    [
     "Source video",
     "media/input/7275094-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-7/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-replace-7/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-replace-7/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Man with headphones"
  },
  {
   "name": "s35-style-2",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Convert the video into a Sketch style.",
   "focus": [
    "Sketch style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/9631752-uhd_4096_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-2/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-style-2/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-style-2/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Sketch"
  },
  {
   "name": "s35-style-4",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Convert the video into a Paper Cutting style.",
   "focus": [
    "Paper Cutting style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3254006-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-style-4/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-style-4/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Paper cutting"
  },
  {
   "name": "s35-add-5",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Add a birthday cake with candles on the floor in front of the dogs.",
   "focus": [
    "a birthday cake with candles"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4772989-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-add-5/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-add-5/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-add-5/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Birthday cake"
  },
  {
   "name": "s45-add-5",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Add a croissant on a small plate next to the coffee cup.",
   "focus": [
    "a croissant on a small plate"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-add-5/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s45-add-5/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s45-add-5/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Croissant"
  },
  {
   "name": "s35-remove-4",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Remove the woman on the left.",
   "focus": [
    "the woman on the left"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-remove-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-remove-4/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-remove-4/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Woman on the left"
  },
  {
   "name": "s45-remove-10",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Remove the young boy from the bed.",
   "focus": [
    "the young boy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-remove-10/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s45-remove-10/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s45-remove-10/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Young boy"
  },
  {
   "name": "s45-remove-3",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Remove the brown poodle puppy from the sofa.",
   "focus": [
    "the brown poodle puppy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-remove-3/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s45-remove-3/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s45-remove-3/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Poodle puppy"
  },
  {
   "name": "s45-replace-6",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Replace the woman sitting at the desk with a raccoon sitting in her place, interacting with the laptop and looking at the sticky notes on the glass wall.",
   "focus": [
    "the woman sitting at the desk",
    "a raccoon"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-replace-6/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s45-replace-6/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s45-replace-6/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Raccoon at desk"
  },
  {
   "name": "s35-replace-4",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Replace the bulldog on the grass with a pot-bellied pig.",
   "focus": [
    "the bulldog on the grass",
    "a pot-bellied pig"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4874384-uhd_3840_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-replace-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-replace-4/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-replace-4/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Pot-bellied pig"
  },
  {
   "name": "s45-replace-10",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Replace the white coffee cup with a stack of three colorful macarons.",
   "focus": [
    "the white coffee cup",
    "a stack of three colorful macarons"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-replace-10/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s45-replace-10/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s45-replace-10/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Macarons"
  },
  {
   "name": "s35-style-6",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Convert the video into a Irasutoya style.",
   "focus": [
    "Irasutoya style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855934-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-6/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-style-6/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-style-6/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Irasutoya"
  },
  {
   "name": "s35-style-3",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Convert the video into a Watercolor style.",
   "focus": [
    "Watercolor style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855029-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-3/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-style-3/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-style-3/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Watercolor"
  },
  {
   "name": "s35-style-7",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Convert the video into a Jojo style.",
   "focus": [
    "Jojo style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3195531-uhd_3840_2160_25fps_resampled.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-7/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-style-7/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-style-7/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Jojo"
  },
  {
   "name": "s35-add-6",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Add a small, red bow tie around the Corgi's neck.",
   "focus": [
    "a small, red bow tie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-add-6/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-add-6/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-add-6/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Red bow tie"
  },
  {
   "name": "s35-remove-0",
   "task": "Remove",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Remove the entire vase of flowers.",
   "focus": [
    "the entire vase of flowers"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1847910-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-remove-0/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-remove-0/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-remove-0/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Vase of flowers"
  },
  {
   "name": "s45-replace-1",
   "task": "Replace",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Replace the takeaway coffee cup in the foreground with a clear glass of water.",
   "focus": [
    "the takeaway coffee cup in the foreground",
    "a clear glass of water"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-replace-1/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s45-replace-1/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s45-replace-1/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Glass of water"
  },
  {
   "name": "s35-style-0",
   "task": "Style",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Convert the video into a Ghibli style.",
   "focus": [
    "Ghibli style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-style-0/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-style-0/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-style-0/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Ghibli"
  },
  {
   "name": "s20-add-4",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Add a small pink paper boat floating on the water to the left of the duck.",
   "focus": [
    "a small pink paper boat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s20-add-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s20-add-4/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s20-add-4/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Pink paper boat"
  },
  {
   "name": "s45-add-1",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Add a small, red dragon with wings perched on the desk next to the man.",
   "focus": [
    "a small, red dragon with wings"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s45-add-1/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s45-add-1/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s45-add-1/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Red dragon"
  },
  {
   "name": "s35-add-2",
   "task": "Add",
   "editor": "VideoCoF",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Add a gorilla on the left, standing and trying to copy the dance moves.",
   "focus": [
    "a gorilla"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/videocof/s35-add-2/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/videocof/s35-add-2/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/videocof/s35-add-2/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Dancing gorilla"
  },
  {
   "name": "s35-replace-1",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Replace the German Shepherd dog with a panda sitting on the path.",
   "focus": [
    "the German Shepherd dog",
    "a panda"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4068820-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-1/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-replace-1/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-replace-1/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Dog to panda"
  },
  {
   "name": "s45-remove-9",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Remove the man in the green hoodie.",
   "focus": [
    "the man in the green hoodie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-remove-9/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s45-remove-9/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s45-remove-9/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Green hoodie"
  },
  {
   "name": "s45-style-8",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Convert the video into a Ukiyo-e style.",
   "focus": [
    "Ukiyo-e style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-style-8/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s45-style-8/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s45-style-8/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Ukiyo-e"
  },
  {
   "name": "s35-replace-5",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Replace the red and white striped lighthouse in the background with an ancient stone watchtower.",
   "focus": [
    "the red and white striped lighthouse",
    "an ancient stone watchtower"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5081743-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-5/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-replace-5/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-replace-5/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Stone watchtower"
  },
  {
   "name": "s35-add-7",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Add a colorful party hat on the boy's head.",
   "focus": [
    "a colorful party hat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-add-7/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-add-7/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-add-7/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Party hat"
  },
  {
   "name": "s45-remove-5",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Remove the coffee cup and saucer from the table.",
   "focus": [
    "the coffee cup and saucer"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-remove-5/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s45-remove-5/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s45-remove-5/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Cup and saucer"
  },
  {
   "name": "s20-style-1",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Convert the video into a Van Gogh style.",
   "focus": [
    "Van Gogh style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s20-style-1/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s20-style-1/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s20-style-1/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Van Gogh"
  },
  {
   "name": "s45-add-7",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Add a open pizza box and several empty energy drink cans on the desk.",
   "focus": [
    "a open pizza box and several empty energy drink cans"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5377684-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-add-7/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s45-add-7/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s45-add-7/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Pizza box and cans"
  },
  {
   "name": "s20-remove-4",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Remove the mallard duck from the water.",
   "focus": [
    "the mallard duck"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s20-remove-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s20-remove-4/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s20-remove-4/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Mallard duck"
  },
  {
   "name": "s35-remove-8",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Remove the chipmunk on the right.",
   "focus": [
    "the chipmunk on the right"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4704244-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-remove-8/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-remove-8/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-remove-8/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Chipmunk"
  },
  {
   "name": "s35-replace-3",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Replace the grey Weimaraner dog with a golden retriever.",
   "focus": [
    "the grey Weimaraner dog",
    "a golden retriever"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4747171-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-3/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-replace-3/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-replace-3/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Golden retriever"
  },
  {
   "name": "s35-replace-7",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Replace the woman sitting in the chair with an elderly man wearing headphones.",
   "focus": [
    "the woman sitting in the chair",
    "an elderly man wearing headphones"
   ],
   "clips": [
    [
     "Source video",
     "media/input/7275094-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-7/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-replace-7/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-replace-7/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Man with headphones"
  },
  {
   "name": "s35-style-2",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Convert the video into a Sketch style.",
   "focus": [
    "Sketch style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/9631752-uhd_4096_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-2/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-style-2/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-style-2/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Sketch"
  },
  {
   "name": "s35-style-4",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Convert the video into a Paper Cutting style.",
   "focus": [
    "Paper Cutting style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3254006-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-style-4/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-style-4/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Paper cutting"
  },
  {
   "name": "s35-add-5",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Add a birthday cake with candles on the floor in front of the dogs.",
   "focus": [
    "a birthday cake with candles"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4772989-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-add-5/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-add-5/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-add-5/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Birthday cake"
  },
  {
   "name": "s45-add-5",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Add a croissant on a small plate next to the coffee cup.",
   "focus": [
    "a croissant on a small plate"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-add-5/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s45-add-5/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s45-add-5/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Croissant"
  },
  {
   "name": "s35-remove-4",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Remove the woman on the left.",
   "focus": [
    "the woman on the left"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-remove-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-remove-4/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-remove-4/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Woman on the left"
  },
  {
   "name": "s45-remove-10",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Remove the young boy from the bed.",
   "focus": [
    "the young boy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-remove-10/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s45-remove-10/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s45-remove-10/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Young boy"
  },
  {
   "name": "s45-remove-3",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Remove the brown poodle puppy from the sofa.",
   "focus": [
    "the brown poodle puppy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-remove-3/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s45-remove-3/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s45-remove-3/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Poodle puppy"
  },
  {
   "name": "s45-replace-6",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Replace the woman sitting at the desk with a raccoon sitting in her place, interacting with the laptop and looking at the sticky notes on the glass wall.",
   "focus": [
    "the woman sitting at the desk",
    "a raccoon"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-replace-6/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s45-replace-6/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s45-replace-6/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Raccoon at desk"
  },
  {
   "name": "s35-replace-4",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Replace the bulldog on the grass with a pot-bellied pig.",
   "focus": [
    "the bulldog on the grass",
    "a pot-bellied pig"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4874384-uhd_3840_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-replace-4/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-replace-4/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Pot-bellied pig"
  },
  {
   "name": "s45-replace-10",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Replace the white coffee cup with a stack of three colorful macarons.",
   "focus": [
    "the white coffee cup",
    "a stack of three colorful macarons"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-replace-10/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s45-replace-10/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s45-replace-10/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Macarons"
  },
  {
   "name": "s35-style-6",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Convert the video into a Irasutoya style.",
   "focus": [
    "Irasutoya style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855934-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-6/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-style-6/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-style-6/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Irasutoya"
  },
  {
   "name": "s35-style-3",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Convert the video into a Watercolor style.",
   "focus": [
    "Watercolor style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855029-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-3/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-style-3/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-style-3/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Watercolor"
  },
  {
   "name": "s35-style-7",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Convert the video into a Jojo style.",
   "focus": [
    "Jojo style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3195531-uhd_3840_2160_25fps_resampled.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-7/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-style-7/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-style-7/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Jojo"
  },
  {
   "name": "s35-add-6",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Add a small, red bow tie around the Corgi's neck.",
   "focus": [
    "a small, red bow tie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-add-6/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-add-6/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-add-6/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Red bow tie"
  },
  {
   "name": "s35-remove-0",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Remove the entire vase of flowers.",
   "focus": [
    "the entire vase of flowers"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1847910-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-remove-0/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-remove-0/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-remove-0/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Vase of flowers"
  },
  {
   "name": "s45-replace-1",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Replace the takeaway coffee cup in the foreground with a clear glass of water.",
   "focus": [
    "the takeaway coffee cup in the foreground",
    "a clear glass of water"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-replace-1/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s45-replace-1/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s45-replace-1/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Glass of water"
  },
  {
   "name": "s35-style-0",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Convert the video into a Ghibli style.",
   "focus": [
    "Ghibli style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-0/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-style-0/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-style-0/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Ghibli"
  },
  {
   "name": "s20-add-4",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Add a small pink paper boat floating on the water to the left of the duck.",
   "focus": [
    "a small pink paper boat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s20-add-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s20-add-4/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s20-add-4/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Pink paper boat"
  },
  {
   "name": "s45-add-1",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Add a small, red dragon with wings perched on the desk next to the man.",
   "focus": [
    "a small, red dragon with wings"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-add-1/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s45-add-1/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s45-add-1/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Red dragon"
  },
  {
   "name": "s35-add-2",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "5×",
   "prompt": "Add a gorilla on the left, standing and trying to copy the dance moves.",
   "focus": [
    "a gorilla"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-add-2/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-add-2/5x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-add-2/5x-easycache-ours.mp4"
    ]
   ],
   "caption": "Dancing gorilla"
  },
  {
   "name": "s35-replace-1",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Replace the German Shepherd dog with a panda sitting on the path.",
   "focus": [
    "the German Shepherd dog",
    "a panda"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4068820-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-1/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-replace-1/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-replace-1/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Dog to panda"
  },
  {
   "name": "s45-remove-9",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Remove the man in the green hoodie.",
   "focus": [
    "the man in the green hoodie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-remove-9/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s45-remove-9/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s45-remove-9/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Green hoodie"
  },
  {
   "name": "s45-style-8",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Convert the video into a Ukiyo-e style.",
   "focus": [
    "Ukiyo-e style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-style-8/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s45-style-8/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s45-style-8/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Ukiyo-e"
  },
  {
   "name": "s35-replace-5",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Replace the red and white striped lighthouse in the background with an ancient stone watchtower.",
   "focus": [
    "the red and white striped lighthouse",
    "an ancient stone watchtower"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5081743-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-5/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-replace-5/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-replace-5/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Stone watchtower"
  },
  {
   "name": "s35-add-7",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Add a colorful party hat on the boy's head.",
   "focus": [
    "a colorful party hat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-add-7/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-add-7/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-add-7/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Party hat"
  },
  {
   "name": "s45-remove-5",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Remove the coffee cup and saucer from the table.",
   "focus": [
    "the coffee cup and saucer"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-remove-5/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s45-remove-5/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s45-remove-5/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Cup and saucer"
  },
  {
   "name": "s20-style-1",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Convert the video into a Van Gogh style.",
   "focus": [
    "Van Gogh style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s20-style-1/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s20-style-1/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s20-style-1/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Van Gogh"
  },
  {
   "name": "s45-add-7",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Add a open pizza box and several empty energy drink cans on the desk.",
   "focus": [
    "a open pizza box and several empty energy drink cans"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5377684-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-add-7/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s45-add-7/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s45-add-7/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Pizza box and cans"
  },
  {
   "name": "s20-remove-4",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Remove the mallard duck from the water.",
   "focus": [
    "the mallard duck"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s20-remove-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s20-remove-4/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s20-remove-4/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Mallard duck"
  },
  {
   "name": "s35-remove-8",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Remove the chipmunk on the right.",
   "focus": [
    "the chipmunk on the right"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4704244-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-remove-8/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-remove-8/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-remove-8/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Chipmunk"
  },
  {
   "name": "s35-replace-3",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Replace the grey Weimaraner dog with a golden retriever.",
   "focus": [
    "the grey Weimaraner dog",
    "a golden retriever"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4747171-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-3/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-replace-3/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-replace-3/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Golden retriever"
  },
  {
   "name": "s35-replace-7",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Replace the woman sitting in the chair with an elderly man wearing headphones.",
   "focus": [
    "the woman sitting in the chair",
    "an elderly man wearing headphones"
   ],
   "clips": [
    [
     "Source video",
     "media/input/7275094-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-7/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-replace-7/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-replace-7/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Man with headphones"
  },
  {
   "name": "s35-style-2",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Convert the video into a Sketch style.",
   "focus": [
    "Sketch style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/9631752-uhd_4096_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-2/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-style-2/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-style-2/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Sketch"
  },
  {
   "name": "s35-style-4",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Convert the video into a Paper Cutting style.",
   "focus": [
    "Paper Cutting style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3254006-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-style-4/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-style-4/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Paper cutting"
  },
  {
   "name": "s35-add-5",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Add a birthday cake with candles on the floor in front of the dogs.",
   "focus": [
    "a birthday cake with candles"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4772989-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-add-5/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-add-5/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-add-5/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Birthday cake"
  },
  {
   "name": "s45-add-5",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Add a croissant on a small plate next to the coffee cup.",
   "focus": [
    "a croissant on a small plate"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-add-5/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s45-add-5/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s45-add-5/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Croissant"
  },
  {
   "name": "s35-remove-4",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Remove the woman on the left.",
   "focus": [
    "the woman on the left"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-remove-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-remove-4/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-remove-4/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Woman on the left"
  },
  {
   "name": "s45-remove-10",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Remove the young boy from the bed.",
   "focus": [
    "the young boy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-remove-10/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s45-remove-10/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s45-remove-10/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Young boy"
  },
  {
   "name": "s45-remove-3",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Remove the brown poodle puppy from the sofa.",
   "focus": [
    "the brown poodle puppy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-remove-3/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s45-remove-3/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s45-remove-3/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Poodle puppy"
  },
  {
   "name": "s45-replace-6",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Replace the woman sitting at the desk with a raccoon sitting in her place, interacting with the laptop and looking at the sticky notes on the glass wall.",
   "focus": [
    "the woman sitting at the desk",
    "a raccoon"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-replace-6/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s45-replace-6/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s45-replace-6/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Raccoon at desk"
  },
  {
   "name": "s35-replace-4",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Replace the bulldog on the grass with a pot-bellied pig.",
   "focus": [
    "the bulldog on the grass",
    "a pot-bellied pig"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4874384-uhd_3840_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-replace-4/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-replace-4/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Pot-bellied pig"
  },
  {
   "name": "s45-replace-10",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Replace the white coffee cup with a stack of three colorful macarons.",
   "focus": [
    "the white coffee cup",
    "a stack of three colorful macarons"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-replace-10/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s45-replace-10/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s45-replace-10/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Macarons"
  },
  {
   "name": "s35-style-6",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Convert the video into a Irasutoya style.",
   "focus": [
    "Irasutoya style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855934-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-6/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-style-6/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-style-6/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Irasutoya"
  },
  {
   "name": "s35-style-3",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Convert the video into a Watercolor style.",
   "focus": [
    "Watercolor style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855029-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-3/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-style-3/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-style-3/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Watercolor"
  },
  {
   "name": "s35-style-7",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Convert the video into a Jojo style.",
   "focus": [
    "Jojo style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3195531-uhd_3840_2160_25fps_resampled.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-7/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-style-7/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-style-7/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Jojo"
  },
  {
   "name": "s35-add-6",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Add a small, red bow tie around the Corgi's neck.",
   "focus": [
    "a small, red bow tie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-add-6/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-add-6/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-add-6/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Red bow tie"
  },
  {
   "name": "s35-remove-0",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Remove the entire vase of flowers.",
   "focus": [
    "the entire vase of flowers"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1847910-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-remove-0/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-remove-0/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-remove-0/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Vase of flowers"
  },
  {
   "name": "s45-replace-1",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Replace the takeaway coffee cup in the foreground with a clear glass of water.",
   "focus": [
    "the takeaway coffee cup in the foreground",
    "a clear glass of water"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-replace-1/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s45-replace-1/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s45-replace-1/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Glass of water"
  },
  {
   "name": "s35-style-0",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Convert the video into a Ghibli style.",
   "focus": [
    "Ghibli style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-0/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-style-0/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-style-0/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Ghibli"
  },
  {
   "name": "s20-add-4",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Add a small pink paper boat floating on the water to the left of the duck.",
   "focus": [
    "a small pink paper boat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s20-add-4/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s20-add-4/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s20-add-4/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Pink paper boat"
  },
  {
   "name": "s45-add-1",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Add a small, red dragon with wings perched on the desk next to the man.",
   "focus": [
    "a small, red dragon with wings"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-add-1/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s45-add-1/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s45-add-1/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Red dragon"
  },
  {
   "name": "s35-add-2",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "EasyCache",
   "budget": "10×",
   "prompt": "Add a gorilla on the left, standing and trying to copy the dance moves.",
   "focus": [
    "a gorilla"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-add-2/vanilla.mp4"
    ],
    [
     "EasyCache",
     "media/bernini/s35-add-2/10x-easycache-naive.mp4"
    ],
    [
     "EasyCache + DnA",
     "media/bernini/s35-add-2/10x-easycache-ours.mp4"
    ]
   ],
   "caption": "Dancing gorilla"
  },
  {
   "name": "s35-replace-1",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Replace the German Shepherd dog with a panda sitting on the path.",
   "focus": [
    "the German Shepherd dog",
    "a panda"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4068820-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-1/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-replace-1/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-replace-1/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Dog to panda"
  },
  {
   "name": "s45-remove-9",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Remove the man in the green hoodie.",
   "focus": [
    "the man in the green hoodie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-remove-9/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s45-remove-9/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s45-remove-9/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Green hoodie"
  },
  {
   "name": "s45-style-8",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Convert the video into a Ukiyo-e style.",
   "focus": [
    "Ukiyo-e style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-style-8/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s45-style-8/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s45-style-8/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Ukiyo-e"
  },
  {
   "name": "s35-replace-5",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Replace the red and white striped lighthouse in the background with an ancient stone watchtower.",
   "focus": [
    "the red and white striped lighthouse",
    "an ancient stone watchtower"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5081743-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-5/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-replace-5/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-replace-5/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Stone watchtower"
  },
  {
   "name": "s35-add-7",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Add a colorful party hat on the boy's head.",
   "focus": [
    "a colorful party hat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-add-7/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-add-7/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-add-7/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Party hat"
  },
  {
   "name": "s45-remove-5",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Remove the coffee cup and saucer from the table.",
   "focus": [
    "the coffee cup and saucer"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-remove-5/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s45-remove-5/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s45-remove-5/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Cup and saucer"
  },
  {
   "name": "s20-style-1",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Convert the video into a Van Gogh style.",
   "focus": [
    "Van Gogh style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s20-style-1/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s20-style-1/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s20-style-1/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Van Gogh"
  },
  {
   "name": "s45-add-7",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Add a open pizza box and several empty energy drink cans on the desk.",
   "focus": [
    "a open pizza box and several empty energy drink cans"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5377684-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-add-7/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s45-add-7/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s45-add-7/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Pizza box and cans"
  },
  {
   "name": "s20-remove-4",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Remove the mallard duck from the water.",
   "focus": [
    "the mallard duck"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s20-remove-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s20-remove-4/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s20-remove-4/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Mallard duck"
  },
  {
   "name": "s35-remove-8",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Remove the chipmunk on the right.",
   "focus": [
    "the chipmunk on the right"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4704244-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-remove-8/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-remove-8/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-remove-8/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Chipmunk"
  },
  {
   "name": "s35-replace-3",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Replace the grey Weimaraner dog with a golden retriever.",
   "focus": [
    "the grey Weimaraner dog",
    "a golden retriever"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4747171-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-3/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-replace-3/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-replace-3/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Golden retriever"
  },
  {
   "name": "s35-replace-7",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Replace the woman sitting in the chair with an elderly man wearing headphones.",
   "focus": [
    "the woman sitting in the chair",
    "an elderly man wearing headphones"
   ],
   "clips": [
    [
     "Source video",
     "media/input/7275094-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-7/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-replace-7/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-replace-7/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Man with headphones"
  },
  {
   "name": "s35-style-2",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Convert the video into a Sketch style.",
   "focus": [
    "Sketch style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/9631752-uhd_4096_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-2/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-style-2/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-style-2/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Sketch"
  },
  {
   "name": "s35-style-4",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Convert the video into a Paper Cutting style.",
   "focus": [
    "Paper Cutting style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3254006-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-style-4/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-style-4/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Paper cutting"
  },
  {
   "name": "s35-add-5",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Add a birthday cake with candles on the floor in front of the dogs.",
   "focus": [
    "a birthday cake with candles"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4772989-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-add-5/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-add-5/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-add-5/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Birthday cake"
  },
  {
   "name": "s45-add-5",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Add a croissant on a small plate next to the coffee cup.",
   "focus": [
    "a croissant on a small plate"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-add-5/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s45-add-5/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s45-add-5/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Croissant"
  },
  {
   "name": "s35-remove-4",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Remove the woman on the left.",
   "focus": [
    "the woman on the left"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-remove-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-remove-4/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-remove-4/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Woman on the left"
  },
  {
   "name": "s45-remove-10",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Remove the young boy from the bed.",
   "focus": [
    "the young boy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-remove-10/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s45-remove-10/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s45-remove-10/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Young boy"
  },
  {
   "name": "s45-remove-3",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Remove the brown poodle puppy from the sofa.",
   "focus": [
    "the brown poodle puppy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-remove-3/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s45-remove-3/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s45-remove-3/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Poodle puppy"
  },
  {
   "name": "s45-replace-6",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Replace the woman sitting at the desk with a raccoon sitting in her place, interacting with the laptop and looking at the sticky notes on the glass wall.",
   "focus": [
    "the woman sitting at the desk",
    "a raccoon"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-replace-6/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s45-replace-6/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s45-replace-6/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Raccoon at desk"
  },
  {
   "name": "s35-replace-4",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Replace the bulldog on the grass with a pot-bellied pig.",
   "focus": [
    "the bulldog on the grass",
    "a pot-bellied pig"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4874384-uhd_3840_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-replace-4/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-replace-4/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Pot-bellied pig"
  },
  {
   "name": "s45-replace-10",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Replace the white coffee cup with a stack of three colorful macarons.",
   "focus": [
    "the white coffee cup",
    "a stack of three colorful macarons"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-replace-10/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s45-replace-10/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s45-replace-10/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Macarons"
  },
  {
   "name": "s35-style-6",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Convert the video into a Irasutoya style.",
   "focus": [
    "Irasutoya style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855934-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-6/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-style-6/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-style-6/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Irasutoya"
  },
  {
   "name": "s35-style-3",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Convert the video into a Watercolor style.",
   "focus": [
    "Watercolor style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855029-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-3/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-style-3/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-style-3/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Watercolor"
  },
  {
   "name": "s35-style-7",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Convert the video into a Jojo style.",
   "focus": [
    "Jojo style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3195531-uhd_3840_2160_25fps_resampled.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-7/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-style-7/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-style-7/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Jojo"
  },
  {
   "name": "s35-add-6",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Add a small, red bow tie around the Corgi's neck.",
   "focus": [
    "a small, red bow tie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-add-6/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-add-6/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-add-6/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Red bow tie"
  },
  {
   "name": "s35-remove-0",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Remove the entire vase of flowers.",
   "focus": [
    "the entire vase of flowers"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1847910-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-remove-0/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-remove-0/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-remove-0/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Vase of flowers"
  },
  {
   "name": "s45-replace-1",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Replace the takeaway coffee cup in the foreground with a clear glass of water.",
   "focus": [
    "the takeaway coffee cup in the foreground",
    "a clear glass of water"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-replace-1/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s45-replace-1/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s45-replace-1/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Glass of water"
  },
  {
   "name": "s35-style-0",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Convert the video into a Ghibli style.",
   "focus": [
    "Ghibli style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-0/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-style-0/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-style-0/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Ghibli"
  },
  {
   "name": "s20-add-4",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Add a small pink paper boat floating on the water to the left of the duck.",
   "focus": [
    "a small pink paper boat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s20-add-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s20-add-4/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s20-add-4/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Pink paper boat"
  },
  {
   "name": "s45-add-1",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Add a small, red dragon with wings perched on the desk next to the man.",
   "focus": [
    "a small, red dragon with wings"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-add-1/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s45-add-1/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s45-add-1/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Red dragon"
  },
  {
   "name": "s35-add-2",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "5×",
   "prompt": "Add a gorilla on the left, standing and trying to copy the dance moves.",
   "focus": [
    "a gorilla"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-add-2/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-add-2/5x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-add-2/5x-magcache-ours.mp4"
    ]
   ],
   "caption": "Dancing gorilla"
  },
  {
   "name": "s35-replace-1",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Replace the German Shepherd dog with a panda sitting on the path.",
   "focus": [
    "the German Shepherd dog",
    "a panda"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4068820-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-1/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-replace-1/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-replace-1/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Dog to panda"
  },
  {
   "name": "s45-remove-9",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Remove the man in the green hoodie.",
   "focus": [
    "the man in the green hoodie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-remove-9/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s45-remove-9/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s45-remove-9/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Green hoodie"
  },
  {
   "name": "s45-style-8",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Convert the video into a Ukiyo-e style.",
   "focus": [
    "Ukiyo-e style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-style-8/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s45-style-8/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s45-style-8/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Ukiyo-e"
  },
  {
   "name": "s35-replace-5",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Replace the red and white striped lighthouse in the background with an ancient stone watchtower.",
   "focus": [
    "the red and white striped lighthouse",
    "an ancient stone watchtower"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5081743-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-5/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-replace-5/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-replace-5/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Stone watchtower"
  },
  {
   "name": "s35-add-7",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Add a colorful party hat on the boy's head.",
   "focus": [
    "a colorful party hat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-add-7/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-add-7/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-add-7/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Party hat"
  },
  {
   "name": "s45-remove-5",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Remove the coffee cup and saucer from the table.",
   "focus": [
    "the coffee cup and saucer"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-remove-5/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s45-remove-5/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s45-remove-5/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Cup and saucer"
  },
  {
   "name": "s20-style-1",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Convert the video into a Van Gogh style.",
   "focus": [
    "Van Gogh style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s20-style-1/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s20-style-1/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s20-style-1/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Van Gogh"
  },
  {
   "name": "s45-add-7",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Add a open pizza box and several empty energy drink cans on the desk.",
   "focus": [
    "a open pizza box and several empty energy drink cans"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5377684-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-add-7/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s45-add-7/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s45-add-7/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Pizza box and cans"
  },
  {
   "name": "s20-remove-4",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Remove the mallard duck from the water.",
   "focus": [
    "the mallard duck"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s20-remove-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s20-remove-4/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s20-remove-4/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Mallard duck"
  },
  {
   "name": "s35-remove-8",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Remove the chipmunk on the right.",
   "focus": [
    "the chipmunk on the right"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4704244-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-remove-8/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-remove-8/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-remove-8/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Chipmunk"
  },
  {
   "name": "s35-replace-3",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Replace the grey Weimaraner dog with a golden retriever.",
   "focus": [
    "the grey Weimaraner dog",
    "a golden retriever"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4747171-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-3/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-replace-3/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-replace-3/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Golden retriever"
  },
  {
   "name": "s35-replace-7",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Replace the woman sitting in the chair with an elderly man wearing headphones.",
   "focus": [
    "the woman sitting in the chair",
    "an elderly man wearing headphones"
   ],
   "clips": [
    [
     "Source video",
     "media/input/7275094-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-7/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-replace-7/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-replace-7/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Man with headphones"
  },
  {
   "name": "s35-style-2",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Convert the video into a Sketch style.",
   "focus": [
    "Sketch style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/9631752-uhd_4096_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-2/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-style-2/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-style-2/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Sketch"
  },
  {
   "name": "s35-style-4",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Convert the video into a Paper Cutting style.",
   "focus": [
    "Paper Cutting style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3254006-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-style-4/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-style-4/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Paper cutting"
  },
  {
   "name": "s35-add-5",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Add a birthday cake with candles on the floor in front of the dogs.",
   "focus": [
    "a birthday cake with candles"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4772989-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-add-5/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-add-5/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-add-5/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Birthday cake"
  },
  {
   "name": "s45-add-5",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Add a croissant on a small plate next to the coffee cup.",
   "focus": [
    "a croissant on a small plate"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-add-5/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s45-add-5/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s45-add-5/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Croissant"
  },
  {
   "name": "s35-remove-4",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Remove the woman on the left.",
   "focus": [
    "the woman on the left"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-remove-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-remove-4/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-remove-4/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Woman on the left"
  },
  {
   "name": "s45-remove-10",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Remove the young boy from the bed.",
   "focus": [
    "the young boy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-remove-10/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s45-remove-10/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s45-remove-10/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Young boy"
  },
  {
   "name": "s45-remove-3",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Remove the brown poodle puppy from the sofa.",
   "focus": [
    "the brown poodle puppy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-remove-3/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s45-remove-3/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s45-remove-3/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Poodle puppy"
  },
  {
   "name": "s45-replace-6",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Replace the woman sitting at the desk with a raccoon sitting in her place, interacting with the laptop and looking at the sticky notes on the glass wall.",
   "focus": [
    "the woman sitting at the desk",
    "a raccoon"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-replace-6/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s45-replace-6/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s45-replace-6/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Raccoon at desk"
  },
  {
   "name": "s35-replace-4",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Replace the bulldog on the grass with a pot-bellied pig.",
   "focus": [
    "the bulldog on the grass",
    "a pot-bellied pig"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4874384-uhd_3840_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-replace-4/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-replace-4/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Pot-bellied pig"
  },
  {
   "name": "s45-replace-10",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Replace the white coffee cup with a stack of three colorful macarons.",
   "focus": [
    "the white coffee cup",
    "a stack of three colorful macarons"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-replace-10/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s45-replace-10/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s45-replace-10/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Macarons"
  },
  {
   "name": "s35-style-6",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Convert the video into a Irasutoya style.",
   "focus": [
    "Irasutoya style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855934-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-6/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-style-6/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-style-6/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Irasutoya"
  },
  {
   "name": "s35-style-3",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Convert the video into a Watercolor style.",
   "focus": [
    "Watercolor style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855029-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-3/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-style-3/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-style-3/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Watercolor"
  },
  {
   "name": "s35-style-7",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Convert the video into a Jojo style.",
   "focus": [
    "Jojo style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3195531-uhd_3840_2160_25fps_resampled.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-7/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-style-7/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-style-7/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Jojo"
  },
  {
   "name": "s35-add-6",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Add a small, red bow tie around the Corgi's neck.",
   "focus": [
    "a small, red bow tie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-add-6/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-add-6/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-add-6/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Red bow tie"
  },
  {
   "name": "s35-remove-0",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Remove the entire vase of flowers.",
   "focus": [
    "the entire vase of flowers"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1847910-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-remove-0/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-remove-0/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-remove-0/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Vase of flowers"
  },
  {
   "name": "s45-replace-1",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Replace the takeaway coffee cup in the foreground with a clear glass of water.",
   "focus": [
    "the takeaway coffee cup in the foreground",
    "a clear glass of water"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-replace-1/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s45-replace-1/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s45-replace-1/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Glass of water"
  },
  {
   "name": "s35-style-0",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Convert the video into a Ghibli style.",
   "focus": [
    "Ghibli style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-0/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-style-0/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-style-0/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Ghibli"
  },
  {
   "name": "s20-add-4",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Add a small pink paper boat floating on the water to the left of the duck.",
   "focus": [
    "a small pink paper boat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s20-add-4/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s20-add-4/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s20-add-4/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Pink paper boat"
  },
  {
   "name": "s45-add-1",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Add a small, red dragon with wings perched on the desk next to the man.",
   "focus": [
    "a small, red dragon with wings"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-add-1/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s45-add-1/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s45-add-1/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Red dragon"
  },
  {
   "name": "s35-add-2",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "MagCache",
   "budget": "10×",
   "prompt": "Add a gorilla on the left, standing and trying to copy the dance moves.",
   "focus": [
    "a gorilla"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-add-2/vanilla.mp4"
    ],
    [
     "MagCache",
     "media/bernini/s35-add-2/10x-magcache-naive.mp4"
    ],
    [
     "MagCache + DnA",
     "media/bernini/s35-add-2/10x-magcache-ours.mp4"
    ]
   ],
   "caption": "Dancing gorilla"
  },
  {
   "name": "s35-replace-1",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Replace the German Shepherd dog with a panda sitting on the path.",
   "focus": [
    "the German Shepherd dog",
    "a panda"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4068820-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-1/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-replace-1/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-replace-1/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Dog to panda"
  },
  {
   "name": "s45-remove-9",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Remove the man in the green hoodie.",
   "focus": [
    "the man in the green hoodie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-remove-9/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s45-remove-9/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s45-remove-9/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Green hoodie"
  },
  {
   "name": "s45-style-8",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Convert the video into a Ukiyo-e style.",
   "focus": [
    "Ukiyo-e style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-style-8/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s45-style-8/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s45-style-8/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Ukiyo-e"
  },
  {
   "name": "s35-replace-5",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Replace the red and white striped lighthouse in the background with an ancient stone watchtower.",
   "focus": [
    "the red and white striped lighthouse",
    "an ancient stone watchtower"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5081743-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-5/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-replace-5/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-replace-5/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Stone watchtower"
  },
  {
   "name": "s35-add-7",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Add a colorful party hat on the boy's head.",
   "focus": [
    "a colorful party hat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-add-7/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-add-7/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-add-7/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Party hat"
  },
  {
   "name": "s45-remove-5",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Remove the coffee cup and saucer from the table.",
   "focus": [
    "the coffee cup and saucer"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-remove-5/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s45-remove-5/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s45-remove-5/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Cup and saucer"
  },
  {
   "name": "s20-style-1",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Convert the video into a Van Gogh style.",
   "focus": [
    "Van Gogh style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s20-style-1/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s20-style-1/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s20-style-1/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Van Gogh"
  },
  {
   "name": "s45-add-7",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Add a open pizza box and several empty energy drink cans on the desk.",
   "focus": [
    "a open pizza box and several empty energy drink cans"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5377684-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-add-7/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s45-add-7/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s45-add-7/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Pizza box and cans"
  },
  {
   "name": "s20-remove-4",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Remove the mallard duck from the water.",
   "focus": [
    "the mallard duck"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s20-remove-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s20-remove-4/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s20-remove-4/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Mallard duck"
  },
  {
   "name": "s35-remove-8",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Remove the chipmunk on the right.",
   "focus": [
    "the chipmunk on the right"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4704244-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-remove-8/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-remove-8/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-remove-8/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Chipmunk"
  },
  {
   "name": "s35-replace-3",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Replace the grey Weimaraner dog with a golden retriever.",
   "focus": [
    "the grey Weimaraner dog",
    "a golden retriever"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4747171-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-3/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-replace-3/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-replace-3/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Golden retriever"
  },
  {
   "name": "s35-replace-7",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Replace the woman sitting in the chair with an elderly man wearing headphones.",
   "focus": [
    "the woman sitting in the chair",
    "an elderly man wearing headphones"
   ],
   "clips": [
    [
     "Source video",
     "media/input/7275094-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-7/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-replace-7/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-replace-7/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Man with headphones"
  },
  {
   "name": "s35-style-2",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Convert the video into a Sketch style.",
   "focus": [
    "Sketch style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/9631752-uhd_4096_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-2/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-style-2/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-style-2/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Sketch"
  },
  {
   "name": "s35-style-4",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Convert the video into a Paper Cutting style.",
   "focus": [
    "Paper Cutting style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3254006-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-style-4/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-style-4/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Paper cutting"
  },
  {
   "name": "s35-add-5",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Add a birthday cake with candles on the floor in front of the dogs.",
   "focus": [
    "a birthday cake with candles"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4772989-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-add-5/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-add-5/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-add-5/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Birthday cake"
  },
  {
   "name": "s45-add-5",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Add a croissant on a small plate next to the coffee cup.",
   "focus": [
    "a croissant on a small plate"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-add-5/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s45-add-5/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s45-add-5/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Croissant"
  },
  {
   "name": "s35-remove-4",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Remove the woman on the left.",
   "focus": [
    "the woman on the left"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-remove-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-remove-4/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-remove-4/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Woman on the left"
  },
  {
   "name": "s45-remove-10",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Remove the young boy from the bed.",
   "focus": [
    "the young boy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-remove-10/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s45-remove-10/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s45-remove-10/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Young boy"
  },
  {
   "name": "s45-remove-3",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Remove the brown poodle puppy from the sofa.",
   "focus": [
    "the brown poodle puppy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-remove-3/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s45-remove-3/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s45-remove-3/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Poodle puppy"
  },
  {
   "name": "s45-replace-6",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Replace the woman sitting at the desk with a raccoon sitting in her place, interacting with the laptop and looking at the sticky notes on the glass wall.",
   "focus": [
    "the woman sitting at the desk",
    "a raccoon"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-replace-6/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s45-replace-6/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s45-replace-6/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Raccoon at desk"
  },
  {
   "name": "s35-replace-4",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Replace the bulldog on the grass with a pot-bellied pig.",
   "focus": [
    "the bulldog on the grass",
    "a pot-bellied pig"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4874384-uhd_3840_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-replace-4/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-replace-4/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Pot-bellied pig"
  },
  {
   "name": "s45-replace-10",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Replace the white coffee cup with a stack of three colorful macarons.",
   "focus": [
    "the white coffee cup",
    "a stack of three colorful macarons"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-replace-10/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s45-replace-10/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s45-replace-10/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Macarons"
  },
  {
   "name": "s35-style-6",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Convert the video into a Irasutoya style.",
   "focus": [
    "Irasutoya style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855934-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-6/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-style-6/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-style-6/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Irasutoya"
  },
  {
   "name": "s35-style-3",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Convert the video into a Watercolor style.",
   "focus": [
    "Watercolor style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855029-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-3/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-style-3/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-style-3/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Watercolor"
  },
  {
   "name": "s35-style-7",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Convert the video into a Jojo style.",
   "focus": [
    "Jojo style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3195531-uhd_3840_2160_25fps_resampled.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-7/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-style-7/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-style-7/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Jojo"
  },
  {
   "name": "s35-add-6",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Add a small, red bow tie around the Corgi's neck.",
   "focus": [
    "a small, red bow tie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-add-6/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-add-6/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-add-6/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Red bow tie"
  },
  {
   "name": "s35-remove-0",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Remove the entire vase of flowers.",
   "focus": [
    "the entire vase of flowers"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1847910-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-remove-0/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-remove-0/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-remove-0/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Vase of flowers"
  },
  {
   "name": "s45-replace-1",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Replace the takeaway coffee cup in the foreground with a clear glass of water.",
   "focus": [
    "the takeaway coffee cup in the foreground",
    "a clear glass of water"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-replace-1/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s45-replace-1/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s45-replace-1/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Glass of water"
  },
  {
   "name": "s35-style-0",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Convert the video into a Ghibli style.",
   "focus": [
    "Ghibli style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-0/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-style-0/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-style-0/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Ghibli"
  },
  {
   "name": "s20-add-4",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Add a small pink paper boat floating on the water to the left of the duck.",
   "focus": [
    "a small pink paper boat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s20-add-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s20-add-4/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s20-add-4/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Pink paper boat"
  },
  {
   "name": "s45-add-1",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Add a small, red dragon with wings perched on the desk next to the man.",
   "focus": [
    "a small, red dragon with wings"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-add-1/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s45-add-1/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s45-add-1/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Red dragon"
  },
  {
   "name": "s35-add-2",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "5×",
   "prompt": "Add a gorilla on the left, standing and trying to copy the dance moves.",
   "focus": [
    "a gorilla"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-add-2/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-add-2/5x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-add-2/5x-dicache-ours.mp4"
    ]
   ],
   "caption": "Dancing gorilla"
  },
  {
   "name": "s35-replace-1",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Replace the German Shepherd dog with a panda sitting on the path.",
   "focus": [
    "the German Shepherd dog",
    "a panda"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4068820-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-1/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-replace-1/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-replace-1/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Dog to panda"
  },
  {
   "name": "s45-remove-9",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Remove the man in the green hoodie.",
   "focus": [
    "the man in the green hoodie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-remove-9/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s45-remove-9/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s45-remove-9/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Green hoodie"
  },
  {
   "name": "s45-style-8",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Convert the video into a Ukiyo-e style.",
   "focus": [
    "Ukiyo-e style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-style-8/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s45-style-8/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s45-style-8/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Ukiyo-e"
  },
  {
   "name": "s35-replace-5",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Replace the red and white striped lighthouse in the background with an ancient stone watchtower.",
   "focus": [
    "the red and white striped lighthouse",
    "an ancient stone watchtower"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5081743-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-5/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-replace-5/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-replace-5/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Stone watchtower"
  },
  {
   "name": "s35-add-7",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Add a colorful party hat on the boy's head.",
   "focus": [
    "a colorful party hat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-add-7/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-add-7/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-add-7/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Party hat"
  },
  {
   "name": "s45-remove-5",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Remove the coffee cup and saucer from the table.",
   "focus": [
    "the coffee cup and saucer"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-remove-5/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s45-remove-5/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s45-remove-5/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Cup and saucer"
  },
  {
   "name": "s20-style-1",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Convert the video into a Van Gogh style.",
   "focus": [
    "Van Gogh style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s20-style-1/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s20-style-1/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s20-style-1/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Van Gogh"
  },
  {
   "name": "s45-add-7",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Add a open pizza box and several empty energy drink cans on the desk.",
   "focus": [
    "a open pizza box and several empty energy drink cans"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5377684-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-add-7/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s45-add-7/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s45-add-7/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Pizza box and cans"
  },
  {
   "name": "s20-remove-4",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Remove the mallard duck from the water.",
   "focus": [
    "the mallard duck"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s20-remove-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s20-remove-4/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s20-remove-4/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Mallard duck"
  },
  {
   "name": "s35-remove-8",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Remove the chipmunk on the right.",
   "focus": [
    "the chipmunk on the right"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4704244-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-remove-8/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-remove-8/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-remove-8/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Chipmunk"
  },
  {
   "name": "s35-replace-3",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Replace the grey Weimaraner dog with a golden retriever.",
   "focus": [
    "the grey Weimaraner dog",
    "a golden retriever"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4747171-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-3/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-replace-3/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-replace-3/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Golden retriever"
  },
  {
   "name": "s35-replace-7",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Replace the woman sitting in the chair with an elderly man wearing headphones.",
   "focus": [
    "the woman sitting in the chair",
    "an elderly man wearing headphones"
   ],
   "clips": [
    [
     "Source video",
     "media/input/7275094-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-7/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-replace-7/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-replace-7/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Man with headphones"
  },
  {
   "name": "s35-style-2",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Convert the video into a Sketch style.",
   "focus": [
    "Sketch style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/9631752-uhd_4096_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-2/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-style-2/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-style-2/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Sketch"
  },
  {
   "name": "s35-style-4",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Convert the video into a Paper Cutting style.",
   "focus": [
    "Paper Cutting style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3254006-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-style-4/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-style-4/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Paper cutting"
  },
  {
   "name": "s35-add-5",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Add a birthday cake with candles on the floor in front of the dogs.",
   "focus": [
    "a birthday cake with candles"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4772989-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-add-5/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-add-5/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-add-5/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Birthday cake"
  },
  {
   "name": "s45-add-5",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Add a croissant on a small plate next to the coffee cup.",
   "focus": [
    "a croissant on a small plate"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-add-5/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s45-add-5/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s45-add-5/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Croissant"
  },
  {
   "name": "s35-remove-4",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Remove the woman on the left.",
   "focus": [
    "the woman on the left"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-remove-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-remove-4/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-remove-4/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Woman on the left"
  },
  {
   "name": "s45-remove-10",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Remove the young boy from the bed.",
   "focus": [
    "the young boy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-remove-10/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s45-remove-10/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s45-remove-10/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Young boy"
  },
  {
   "name": "s45-remove-3",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Remove the brown poodle puppy from the sofa.",
   "focus": [
    "the brown poodle puppy"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5955336-uhd_3840_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-remove-3/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s45-remove-3/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s45-remove-3/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Poodle puppy"
  },
  {
   "name": "s45-replace-6",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Replace the woman sitting at the desk with a raccoon sitting in her place, interacting with the laptop and looking at the sticky notes on the glass wall.",
   "focus": [
    "the woman sitting at the desk",
    "a raccoon"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-replace-6/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s45-replace-6/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s45-replace-6/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Raccoon at desk"
  },
  {
   "name": "s35-replace-4",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Replace the bulldog on the grass with a pot-bellied pig.",
   "focus": [
    "the bulldog on the grass",
    "a pot-bellied pig"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4874384-uhd_3840_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-replace-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-replace-4/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-replace-4/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Pot-bellied pig"
  },
  {
   "name": "s45-replace-10",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Replace the white coffee cup with a stack of three colorful macarons.",
   "focus": [
    "the white coffee cup",
    "a stack of three colorful macarons"
   ],
   "clips": [
    [
     "Source video",
     "media/input/13738487_3840_2160_60fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-replace-10/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s45-replace-10/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s45-replace-10/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Macarons"
  },
  {
   "name": "s35-style-6",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Convert the video into a Irasutoya style.",
   "focus": [
    "Irasutoya style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855934-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-6/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-style-6/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-style-6/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Irasutoya"
  },
  {
   "name": "s35-style-3",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Convert the video into a Watercolor style.",
   "focus": [
    "Watercolor style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/855029-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-3/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-style-3/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-style-3/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Watercolor"
  },
  {
   "name": "s35-style-7",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Convert the video into a Jojo style.",
   "focus": [
    "Jojo style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3195531-uhd_3840_2160_25fps_resampled.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-7/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-style-7/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-style-7/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Jojo"
  },
  {
   "name": "s35-add-6",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Add a small, red bow tie around the Corgi's neck.",
   "focus": [
    "a small, red bow tie"
   ],
   "clips": [
    [
     "Source video",
     "media/input/5262600-uhd_4096_2160_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-add-6/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-add-6/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-add-6/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Red bow tie"
  },
  {
   "name": "s35-remove-0",
   "task": "Remove",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Remove the entire vase of flowers.",
   "focus": [
    "the entire vase of flowers"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1847910-hd_1920_1080_30fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-remove-0/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-remove-0/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-remove-0/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Vase of flowers"
  },
  {
   "name": "s45-replace-1",
   "task": "Replace",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Replace the takeaway coffee cup in the foreground with a clear glass of water.",
   "focus": [
    "the takeaway coffee cup in the foreground",
    "a clear glass of water"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-replace-1/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s45-replace-1/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s45-replace-1/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Glass of water"
  },
  {
   "name": "s35-style-0",
   "task": "Style",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Convert the video into a Ghibli style.",
   "focus": [
    "Ghibli style"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3129424-uhd_3840_2160_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-style-0/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-style-0/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-style-0/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Ghibli"
  },
  {
   "name": "s20-add-4",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Add a small pink paper boat floating on the water to the left of the duck.",
   "focus": [
    "a small pink paper boat"
   ],
   "clips": [
    [
     "Source video",
     "media/input/1500734-hd_1920_1080_24fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s20-add-4/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s20-add-4/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s20-add-4/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Pink paper boat"
  },
  {
   "name": "s45-add-1",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Add a small, red dragon with wings perched on the desk next to the man.",
   "focus": [
    "a small, red dragon with wings"
   ],
   "clips": [
    [
     "Source video",
     "media/input/4064863-uhd_4096_2160_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s45-add-1/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s45-add-1/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s45-add-1/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Red dragon"
  },
  {
   "name": "s35-add-2",
   "task": "Add",
   "editor": "Bernini-R",
   "method": "DiCache",
   "budget": "10×",
   "prompt": "Add a gorilla on the left, standing and trying to copy the dance moves.",
   "focus": [
    "a gorilla"
   ],
   "clips": [
    [
     "Source video",
     "media/input/3873059-hd_1920_1080_25fps.mp4"
    ],
    [
     "Unaccelerated",
     "media/bernini/s35-add-2/vanilla.mp4"
    ],
    [
     "DiCache",
     "media/bernini/s35-add-2/10x-dicache-naive.mp4"
    ],
    [
     "DiCache + DnA",
     "media/bernini/s35-add-2/10x-dicache-ours.mp4"
    ]
   ],
   "caption": "Dancing gorilla"
  }
 ]
};
