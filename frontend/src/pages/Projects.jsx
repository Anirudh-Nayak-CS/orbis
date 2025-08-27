import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { SelectDropdown } from '@/components/Select';
import { Input } from "@/components/ui/input";
import Button from '@/components/Button';
import { useNavigate } from 'react-router-dom';


const API_URL = import.meta.env.VITE_API_URL;

function Projects() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchWord,setSearchWord]=useState('');
  const [event,setEvent]=useState('');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
  
        const response = await axios.get(`${API_URL}/api/projects`, { withCredentials: true })

        setProjects(response.data);
        setLoading(false);
      } catch (err) {
        console.log('Error while fetching projects ',err);
        setError(err.message);
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const handleChange=(e)=> {
   setSearchWord(e.target.value);
  }

  const handleClickForProjectInfo = (project) => {
    navigate(`/project-details/${project.id}`);
  }

  console.log("Filtering with selected event state:", event, " | Type:", typeof event);

  const filteredProjects=projects.filter(project =>  {
    const searchProjects=project.title.toLowerCase().includes(searchWord.toLowerCase());
    const dropdownProjects= !event || project.eventId===parseInt(event) ? true : false;
    return searchProjects && dropdownProjects;
  }
   

  );
  const handleClick=(e) => {
     navigate('/submit-project')
  }

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <>
     <div className="container mx-auto mt-8">
       <div className="text-center mt-28">
        <h1 className="text-3xl font-bold">Find a Project</h1>
        <h2 className='text-lg text-gray-500 dark:text-gray-100'>Check out the projects created across past events</h2>
       </div>
      
       <div className='flex justify-center mt-8 gap-20'>
       <Input type="text" placeholder="Search for Project" onChange={handleChange}/>
        <SelectDropdown onValueChange={(value)=>setEvent(value)} className="z-10"/>
        <Button onClick={handleClick}>Add a project</Button>
       </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
        {filteredProjects.map(project => (
          <div key={project.id} className="bg-white p-4 rounded shadow  border-black dark:border-white border-2 hover:bg-sky-200 cursor-pointer" onClick={() => handleClickForProjectInfo(project)}>
            <div className='flex justify-center'>
              {project.images && project.images.length > 0 && (
                <img src={project.images[0]} alt={project.title} className=' object-cover' />
              )}
            </div>
            <h2 className="text-xl font-bold pt-4 text-center">{project.title}</h2>
            <p className="text-gray-600">{project.description}</p>
            <div className="flex justify-between gap-4 mt-auto pt-4">
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-red-500 ">GitHub</a>
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500">Demo</a>
            </div>
          </div>
        ))}
      </div>
    </div>
    </>
   
  );
}

export default Projects;

