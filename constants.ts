import { SimulationStep, Material } from './types';

export const BRAND_INFO = {
  organizationShortName: "HERE AND NOW AI",
  organizationLongName: "HERE AND NOW AI - Artificial Intelligence Research Institute",
  website: "https://hereandnowai.com",
  email: "info@hereandnowai.com",
  mobile: "+91 996 296 1000",
  slogan: "designed with passion for innovation",
  colors: {
    primary: "#FFDF00",
    secondary: "#004040",
  },
  logo: {
    title: "https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/HNAI%20Title%20-Teal%20%26%20Golden%20Logo%20-%20DESIGN%203%20-%20Raj-07.png",
  },
  chatbot: {
    avatar: "https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/caramel.jpeg",
  },
  socialMedia: {
    blog: "https://hereandnowai.com/blog",
    linkedin: "https://www.linkedin.com/company/hereandnowai/",
    instagram: "https://instagram.com/hereandnow_ai",
    github: "https://github.com/hereandnowai",
    x: "https://x.com/hereandnow_ai",
    youtube: "https://youtube.com/@hereandnow_ai",
  },
};

export const STEPS: SimulationStep[] = ['Upload', 'Mesh', 'Solve', 'Post-Process', 'Report'];

export const SUPPORTED_FILES = ['.step', '.stl', '.iges', '.obj', '.jpg', '.jpeg', '.png'];

export const MATERIALS: Material[] = [
    { name: 'Structural Steel', density: '7850 kg/m³', youngsModulus: '200 GPa' },
    { name: 'Aluminum Alloy', density: '2700 kg/m³', youngsModulus: '71 GPa' },
    { name: 'Titanium Alloy', density: '4430 kg/m³', youngsModulus: '114 GPa' },
    { name: 'Carbon Fiber', density: '1600 kg/m³', youngsModulus: '150 GPa' },
];

export const SIMULATION_TYPES: string[] = ['Static Structural', 'Thermal', 'Modal'];