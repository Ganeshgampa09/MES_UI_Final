// import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";
// import { AppSidebar } from "./AppSidebar";
// import { Bell, LogOut, Search } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Badge } from "@/components/ui/badge";
// import { useNavigate } from "react-router-dom";
// import {
//   Sidebar,
//   SidebarContent,
//   SidebarGroup,
//   SidebarGroupContent,
//   SidebarGroupLabel,
//   SidebarMenu,
//   SidebarMenuButton,
//   SidebarMenuItem,
//   SidebarHeader,
//   SidebarFooter,
//   useSidebar,
// } from "@/components/ui/sidebar";
// import { json } from "stream/consumers";

// interface DashboardLayoutProps {
//   children: React.ReactNode;
// }

// export function DashboardLayout({ children }: DashboardLayoutProps) {
//   const navigate = useNavigate()
//   // const { state } = useSidebar();
//   // const isCollapsed = state === "collapsed";
//   const user = localStorage.getItem("user")
//   const parsedUser = JSON.parse(user) 
//   const name= parsedUser.email.slice(0,2)
//   console.log(name)
 
  
  
//   return (
//     <SidebarProvider>
//       <div className="flex min-h-screen w-full ">
//         <AppSidebar />
//         <SidebarInset className="flex flex-1 flex-col">
//           {/* Header */}
//           <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-white px-6">
//             <SidebarTrigger className="-ml-2" />
            
            
//             {/* <div className="flex flex-1 items-center gap-4">
//               <div className="relative max-w-md flex-1">
//                 <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
//                 <Input
//                   placeholder="Search batches, products..."
//                   className="pl-9"
//                 />
//               </div>
//             </div> */}

//             {/* <div className="flex items-center gap-2">
//               <Button variant="ghost" size="icon" className="relative">
//                 <Bell className="h-5 w-5" />
//                 <Badge className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 text-xs bg-status-critical text-status-critical-foreground">
//                   3
//                 </Badge>
//               </Button>
//             </div> */}
//           <SidebarFooter className="p-4">
//         <div className="flex items-center gap-3">
//           <Button variant='link' onClick={()=> navigate("/dashboard")}>Dashboard</Button>
//             <Button variant="link" onClick={()=>navigate("/All Batches") }>All Batches</Button>
//           <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sidebar-accent">
//             <span className="text-sm font-medium text-sidebar-accent-foreground">
//               {name}
//             </span>
//           </div>
//           {/* {(
//             <div className="flex flex-1 flex-col">
//               <span className="text-sm font-medium text-sidebar-foreground">
//                 Admin User
//               </span>
//               <span className="text-xs text-sidebar-foreground/60">
//                 admin@pharmawatch.com
//               </span>
//             </div>
//           )} */}
//           { (
//             <Button
//               variant="ghost"
//               size="icon"
//               className="h-8 w-8 text-sidebar-foreground/60 hover:text-sidebar-foreground"
//               onClick={()=>navigate('/') }
//             >
//               <LogOut className="h-4 w-4" />
//             </Button>
//           )}
//         </div>
//       </SidebarFooter>

//           </header>

//           {/* Main Content */}
//           <main className="flex-1 overflow-auto bg-muted/30 p-6">
//             {children}
//           </main>
//         </SidebarInset>
//       </div>
//     </SidebarProvider>
//   );
// }




import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { Bell, LogOut, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { json } from "stream/consumers";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  // const { state } = useSidebar();
  // const isCollapsed = state === "collapsed";
  const user = localStorage.getItem("user")
  const parsedUser = JSON.parse(user) 
  const name= parsedUser.email.slice(0,2)
  console.log(name)

  const isOnDashboard = location.pathname === "/dashboard";

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full ">
        <AppSidebar />
        <SidebarInset className="flex flex-1 flex-col">
          {/* Header */}
          <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-white px-6">
            <SidebarTrigger className="-ml-2" />
            
            
            {/* <div className="flex flex-1 items-center gap-4">
              <div className="relative max-w-md flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search batches, products..."
                  className="pl-9"
                />
              </div>
            </div> */}

            {/* <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <Badge className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 text-xs bg-status-critical text-status-critical-foreground">
                  3
                </Badge>
              </Button>
            </div> */}
          <SidebarFooter className="p-4">
        <div className="flex items-center gap-3">
          <Button
            variant='link'
            onClick={() => navigate("/dashboard")}
            // disabled={isOnDashboard}
            // className={isOnDashboard ? " cursor-not-allowed pointer-events-none" : ""}
          >
            Dashboard
          </Button>
            <Button variant="link" onClick={()=>navigate("/All Batches") }>All Batches</Button>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sidebar-accent">
            <span className="text-sm font-medium text-sidebar-accent-foreground">
              {name}
            </span>
          </div>
          {/* {(
            <div className="flex flex-1 flex-col">
              <span className="text-sm font-medium text-sidebar-foreground">
                Admin User
              </span>
              <span className="text-xs text-sidebar-foreground/60">
                admin@pharmawatch.com
              </span>
            </div>
          )} */}
          { (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-sidebar-foreground/60 hover:text-sidebar-foreground"
              onClick={()=>navigate('/') }
            >
              <LogOut className="h-4 w-4" />
            </Button>
          )}
        </div>
      </SidebarFooter>

          </header>

          {/* Main Content */}
          <main className="flex-1 overflow-auto bg-muted/30 p-6">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}