/* Editable forest-layer content; independent of the interface. */
const FOREST_LAYER_DATA = {
  "layers": [
    {
      "id": "above",
      "name": "Above the Canopy",
      "intro": "Above the treetops, open air connects the forest to the wider landscape. Rising currents of warm air help large birds travel with less effort, especially during migration.",
      "details": [
        "Open air above crowns, where wind, sunlight and rising warm air shape movement rather than vegetation.",
        "Broad-winged Hawks often hunt from perches for frogs, rodents and other small prey. Turkey Vultures soar while searching for carrion by smell and sight.",
        "Broad-winged Hawks build stick nests in forest trees. Turkey Vultures lay eggs in sheltered places such as cavities or caves, without constructing a typical nest.",
        "Hawks consume live prey, while vultures remove carrion. Both link the forest to food webs extending far beyond the treetops."
      ],
      "birds": [
        "broad-winged-hawk",
        "turkey-vulture"
      ],
      "refs": [
        [
          "MDC · Broad-winged Hawk",
          "https://mdc.mo.gov/discover-nature/field-guide/broad-winged-hawk"
        ],
        [
          "MDC · Turkey Vulture",
          "https://mdc.mo.gov/discover-nature/field-guide/turkey-vulture"
        ],
        [
          "MDC · Vulture nesting",
          "https://mdc.mo.gov/blogs/discover-nature-notes/scavenger-life-turkey-vultures"
        ]
      ]
    },
    {
      "id": "canopy",
      "name": "Within the Canopy",
      "intro": "The sunlit crowns of mature trees form a complex network of leaves, branches and small openings. Here, many summer birds move among foliage in search of insects, fruit and nesting sites.",
      "details": [
        "Overlapping tree crowns provide leafy cover, branch forks and feeding surfaces; oaks and hickories are common in Missouri upland forests.",
        "Scarlet Tanagers glean insects and eat some fruit. Red-eyed Vireos search leaves for caterpillars and other insects, and eat more fruit around migration.",
        "Tanagers often nest high among tree branches; vireos suspend a small cup from a fork, sometimes in a small tree or shrub below the canopy.",
        "Insect-eating birds connect the energy stored by plants to higher levels of the food web. Fruit-eating birds may also carry seeds to new places."
      ],
      "birds": [
        "scarlet-tanager",
        "red-eyed-vireo"
      ],
      "refs": [
        [
          "MDC · Scarlet Tanager",
          "https://mdc.mo.gov/discover-nature/field-guide/scarlet-tanager"
        ],
        [
          "MDC · Red-eyed Vireo",
          "https://mdc.mo.gov/discover-nature/field-guide/red-eyed-vireo"
        ],
        [
          "MDC · Forests and Woodlands",
          "https://mdc.mo.gov/discover-nature/habitats/forests-woodlands"
        ]
      ]
    },
    {
      "id": "beneath",
      "name": "Beneath the Canopy",
      "intro": "Under the taller trees, saplings and shrubs form a sheltered, often shaded layer. Its branches offer concealment and nesting places, while the nearby ground supplies abundant feeding opportunities.",
      "details": [
        "Young trees, shrubs and low branches create an understory that varies with light, moisture and disturbance.",
        "Kentucky Warblers search near the ground for insects and other small invertebrates. Wood Thrushes turn leaf litter for prey and also eat fruit.",
        "Kentucky Warblers nest on or very near the ground in cover. Wood Thrushes build open cups on branches of small trees or shrubs.",
        "Connected forests with understory and leaf litter support both species. Fragmentation can reduce Wood Thrush nesting success through greater exposure to nest predators and cowbirds."
      ],
      "birds": [
        "kentucky-warbler",
        "wood-thrush"
      ],
      "refs": [
        [
          "MDC · Kentucky Warbler",
          "https://mdc.mo.gov/discover-nature/field-guide/kentucky-warbler"
        ],
        [
          "MDC · Wood Thrush",
          "https://mdc.mo.gov/discover-nature/field-guide/wood-thrush"
        ],
        [
          "Cornell Lab · Wood Thrush life history",
          "https://www.allaboutbirds.org/guide/Wood_Thrush/lifehistory"
        ]
      ]
    },
    {
      "id": "floor",
      "name": "Forest Floor",
      "intro": "Leaves, fallen branches, low plants and decaying wood form a living surface beneath the trees. This layer is rich in hidden invertebrates, fungi and the processes that return nutrients to the soil.",
      "details": [
        "Leaf litter and woody debris retain moisture, offer shelter and provide organic material for decomposition.",
        "Ovenbirds walk across litter searching for invertebrates. Eastern Towhees scratch backward with both feet to uncover seeds and insects, especially in brushy habitat.",
        "Ovenbirds build a covered, dome-shaped nest on the ground. Eastern Towhees often nest on or near the ground beneath dense vegetation.",
        "Fungi and other decomposers break down organic matter, making nutrients available again. Ground-foraging birds consume insects and other invertebrates; many also move into higher layers to sing or seek cover."
      ],
      "birds": [
        "ovenbird",
        "eastern-towhee"
      ],
      "refs": [
        [
          "MDC · Ovenbird",
          "https://mdc.mo.gov/discover-nature/field-guide/ovenbird"
        ],
        [
          "MDC · Eastern Towhee",
          "https://mdc.mo.gov/discover-nature/field-guide/eastern-towhee"
        ],
        [
          "USDA Forest Service · Decomposition and nutrient cycling",
          "https://www.fs.usda.gov/pnw/pubs/229chpt2.pdf"
        ]
      ]
    }
  ],
  "birds": {
    "broad-winged-hawk": {
      "name": "Broad-winged Hawk",
      "image": "images/forests-layers/broad-winged-hawk.webp",
      "alt": "A Broad-winged Hawk perched on the top of a spruce tree.",
      "author": "Courtney Celley / USFWS",
      "license": "U.S. public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Broad-winged_hawk_(54569477784).jpg",
      "href": "guide.html?type=Raptor#bird-index-heading",
      "link": "Find in Bird Guide"
    },
    "red-eyed-vireo": {
      "name": "Red-eyed Vireo",
      "image": "images/forests-layers/red-eyed-vireo.webp",
      "alt": "A Red-eyed Vireo perched among green leaves.",
      "author": "Bill Thompson / USFWS",
      "license": "U.S. public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Red-eyed_Vireo_(8577463371).jpg",
      "href": "https://mdc.mo.gov/discover-nature/field-guide/red-eyed-vireo",
      "link": "MDC species profile"
    },
    "kentucky-warbler": {
      "name": "Kentucky Warbler",
      "image": "images/forests-layers/kentucky-warbler.webp",
      "alt": "A yellow Kentucky Warbler with dark face markings perched on a branch.",
      "author": "lwolfartist",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Kentucky_warbler_catoctin_mountain_park_5.29.23_DSC_2419.jpg",
      "href": "https://mdc.mo.gov/discover-nature/field-guide/kentucky-warbler",
      "link": "MDC species profile"
    },
    "wood-thrush": {
      "name": "Wood Thrush",
      "image": "images/forests-layers/wood-thrush.webp",
      "alt": "A Wood Thrush standing on a fallen branch above leaf litter.",
      "author": "Nate Rathbun / USFWS",
      "license": "U.S. public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Wood_Thrush_(34499547900).jpg",
      "href": "https://mdc.mo.gov/discover-nature/field-guide/wood-thrush",
      "link": "MDC species profile"
    },
    "ovenbird": {
      "name": "Ovenbird",
      "image": "images/forests-layers/ovenbird.webp",
      "alt": "An Ovenbird walking on the forest floor with streaked underparts.",
      "author": "Nate Rathbun / USFWS",
      "license": "U.S. public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Ovenbird_(34754398511).jpg",
      "href": "https://mdc.mo.gov/discover-nature/field-guide/ovenbird",
      "link": "MDC species profile"
    },
    "eastern-towhee": {
      "name": "Eastern Towhee",
      "image": "images/forests-layers/eastern-towhee.webp",
      "alt": "A male Eastern Towhee on leaf litter, with black head and reddish flanks.",
      "author": "Nate Rathbun / USFWS",
      "license": "U.S. public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Eastern_Towhee_(34830106706).jpg",
      "href": "guide.html?type=Songbird#bird-index-heading",
      "link": "Find in Bird Guide"
    },
    "scarlet-tanager": {
      "name": "Scarlet Tanager",
      "image": "images/forests-diversity/scarlet-tanager.webp",
      "alt": "A male Scarlet Tanager with red plumage and black wings.",
      "author": "Ryan A. Candee",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Scarlet_Tanager-Prospect_Park-2.jpg",
      "href": "guide.html?type=Songbird#bird-index-heading",
      "link": "Find in Bird Guide"
    },
    "turkey-vulture": {
      "name": "Turkey Vulture",
      "image": "images/home-science/turkey-vulture.webp",
      "alt": "A Turkey Vulture soaring with spread wings against a blue sky.",
      "author": "Courtney Celley / USFWS",
      "license": "U.S. public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Turkey_vulture_(53671483638).jpg",
      "href": "guide.html?type=Raptor#bird-index-heading",
      "link": "Find in Bird Guide"
    }
  }
};
