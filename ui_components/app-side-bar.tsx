"use client"
import { useState  } from "react";
import { useRouter } from "next/navigation";
import { Store, Inbox, UsersRound, Search, Settings, ChevronRight, CircleArrowRight, ChevronLeft, Coffee, icons } from "lucide-react";
import LogoutModalButton from "@/src/app/(auth_components)/logout";


export function AppSidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const router = useRouter();
  const items = [
    { title: "Cafeterias", url: "/admin/coffee_shops", icon: Store },
    { title: "Cafeteria", url: "/create_cafe", icon: Inbox, gap: true },
    { title: "Funcionários", url: "/employees", icon: UsersRound },
    { title: "Search", url: "#", icon: Search },
    { title: "Settings", url: "#", icon: Settings },
  ];
  return (
    <div className="flex text-black">
      <div
        className={` ${isOpen ? "w-72" : "w-20 "
          } bg-dark-purple h-screen p-5  pt-8 relative duration-300`}
      >
        <ChevronLeft
          
          className={`absolute cursor-pointer z-1 -right-3 top-9 w-7 
           border-2 rounded-full bg-orange-400  ${!isOpen && "rotate-180"}`}
          onClick={() => setIsOpen(!isOpen)}
        />
        <div className="flex gap-x-4 items-center">
          <div><Coffee
            className={`cursor-pointer duration-500 ${isOpen && "rotate-[360deg]"
              }`}
          /></div>
          
          

          <h1
            className={` origin-left font-medium text-xl duration-200 ${!isOpen && "scale-0"
              }`}
          >
            Coffee Manager
          </h1>
        </div>
        <ul className="pt-6">
          {items.map((item, index) => (
            <li
              key={index}
              className={`flex  rounded-md p-2 cursor-pointer hover:bg-amber-200 text-sm items-center gap-x-4 
              ${item.gap ? "mt-9" : "mt-2"} ${index === 0 && "hover:bg-amber-200"
                } `}
                onClick={() =>  router.push("/dashboard/"+item.url)}
            >
              <item.icon size={24}/>
              <span className={`${!isOpen && "hidden"} origin-left duration-200`}>
                {item.title}
              </span>
            </li>
          ))}
        </ul>

        <div className="flex items-end w-full ">
          <LogoutModalButton/>
        </div>
      </div>
      
    </div>
  );
}
