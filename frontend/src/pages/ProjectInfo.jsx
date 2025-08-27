import React, { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import axios from 'axios';
const API_URL = import.meta.env.VITE_API_URL;

const ProjectInfo = () => {
  const [project,setProject]=useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { projectId } = useParams();
  
  useEffect( ()=> {
    const getProject=async ()=> {
      try {
      const response = await axios.get(`${API_URL}/api/projects/${projectId}`, { withCredentials: true });
      if(!response || !response.data) {
        console.log("failed to fetch project Info.");
        setLoading(false);
        return;
      }        
      setProject(response.data);    
      setLoading(false);
      }
      catch (err) {
        console.log("Error while fetching projects. ",err);
        setError(err.message);
        setLoading(false);
      }
     
    }
    getProject();
    
  },[projectId])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      </div>
    );
  }

  return (
    <>
    <div className="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8 mt-28">
      <h1 className="text-3xl font-bold text-gray-900 mb-4 text-center">{project.title}</h1>
      <div className="bg-white shadow overflow-hidden sm:rounded-lg p-6">
        {project.images && project.images.length > 0 && (
          <div className="mb-4 flex justify-center">
            <img src={project.images[0]} alt={project.title} className="max-h-96 object-contain rounded-md" />
          </div>
        )}
        <p className="text-lg text-gray-700 mb-4">{project.description}</p>
        <div className="border-t border-gray-200 pt-4">
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-8">
            {project.event && (
              <div>
                <dt className="text-sm font-medium text-gray-500">Event</dt>
                <dd className="mt-1 text-sm text-gray-900">{project.event.name}</dd>
              </div>
            )}
            {project.team && (
              <div>
                <dt className="text-sm font-medium text-gray-500">Team</dt>
                <dd className="mt-1 text-sm text-gray-900">{project.team.name}</dd>
              </div>
            )}
            {project.githubUrl && (
              <div>
                <dt className="text-sm font-medium text-gray-500">GitHub</dt>
                <dd className="mt-1 text-sm text-blue-600 hover:text-blue-800">
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">{project.githubUrl}</a>
                </dd>
              </div>
            )}
            {project.demoUrl && (
              <div>
                <dt className="text-sm font-medium text-gray-500">Demo</dt>
                <dd className="mt-1 text-sm text-blue-600 hover:text-blue-800">
                  <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">{project.demoUrl}</a>
                </dd>
              </div>
            )}
           
          </dl>
        </div>
      </div>
    </div>
    </>
  );
};

export default ProjectInfo;
