import axios from 'axios';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "./ui/select"
import { useEffect,useState } from "react";

export function SelectDropdown({onValueChange}) {
   const [eventList,setEventList]=useState([]);
   const [loading,setLoading]=useState(false);

    useEffect (()=> {
      const fetchAllEvents = async () => {
        try {
          setLoading(true);
          const response = await axios.get(
            `${import.meta.env.VITE_API_URL}/api/events`,
            { withCredentials: true }
          );
          setEventList(response.data);
          
          setLoading(false);
        }
        catch (error) {
          console.log("Error: ",error);
          setLoading(false);
        }
    
      }
      fetchAllEvents();
   },[]);



  return (
    <Select onValueChange={onValueChange}>
      <SelectTrigger className="w-[300px]">
        <SelectValue placeholder="Select an Event" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {
            eventList.map((element) => {
              return (
              <SelectItem key={element.id} value= {element.id}>{element.name}</SelectItem>
              )
            })
          }
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
