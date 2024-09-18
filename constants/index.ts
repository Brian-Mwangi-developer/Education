import { BarChart, Compass, icons, Layout, List } from "lucide-react";

export const teacherRoutes = [
    {
        icon: List,
        label: "Courses",
        href:"/teacher/courses"
    },
    {
        icon:BarChart,
        label: "Analytics",
        href:"/teacher/analytics"
        
    }

]


export const guestRoutes = [
  {
    icon: Layout,
    label: "Dashboard",
    href: "/",
  },
  {
    icon: Compass,
    label: "Browse",
    href: "/search",
  },
];