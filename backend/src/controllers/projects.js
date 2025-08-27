import prisma from '../config/database.js';

/**
 * Get all projects for an event
 */
export const getEventProjects = async (req, res) => {
  const { eventId } = req.params;
  
  try {
    const projects = await prisma.projectSubmission.findMany({
      where: {
        eventId: parseInt(eventId)
      },
      include: {
        event: true, 
        team: {
          include: {
            members: {
              include: {
                user: {
                  select: {
                    id: true,
                    username: true
                  }
                }
              }
            }
          }
        }
      }
    });
    res.json(projects);
  } catch (error) {
    throw error;
  }
};

/**
 * Submit a new project
 */
export const submitProject = async (req, res) => {
  const { eventId, teamId, title, description, githubUrl, demoUrl, images} = req.body; 
  let imageUploaded = []; 
  try {
    console.log('req.auth.payload.sub:', req.auth.payload.sub);
    
    if(!req.auth?.payload?.sub){
      return res.status(401).json({ error: 'Unauthorized' });
    }
    const auth0UserId = req.auth.payload.sub;
    console.log('Auth0 User ID from Token:', auth0UserId);
    

    const user = await prisma.user.findUnique({
      where: {
        auth0Id: auth0UserId,
      },
      select: {
        id: true,
      },
    });

    console.log('User found in DB:', user);

    if (!user || !user.id) { 
      return res.status(404).json({ error: 'User not found' });
    }

    
    imageUploaded = images || []; 

    const teamMember = await prisma.teamMember.findFirst({
      where: {
        teamId: parseInt(teamId),
        userId: user.id, 
        team:{eventId: parseInt(eventId)},
      }
    });

    if (!teamMember) {
      return res.status(403).json({ error: 'You must be a team member to submit a project' });
    }

    const project = await prisma.projectSubmission.create({
      data: {
        eventId: parseInt(eventId), 
        teamId: parseInt(teamId),   
        title,
        description,
        githubUrl,
        demoUrl,
        images: imageUploaded,
      }
    });

    res.status(201).json(project);
  } catch (error) {
    console.error('Error submitting project:', error);
    res.status(500).json({ error: 'Failed to submit project' });
  }
};
  /**
 * Get all project
 */
 export const getProjects = async (req, res) => {
  try {
    const projects=await prisma.projectSubmission.findMany({ 
      include: {
        event: true, 
      },
    });
    return res.status(200).json(projects);
  }
  catch (error) {
    return res.status(500).json({error:'Failed to get projects'})
  }
 
 }

 /**
  * Get project by its id
  */


export const getProjectById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const projectId = Number(id);
    if (!Number.isInteger(projectId)) {
      return res.status(400).json({ error: 'Invalid project id' });
    }
    const project = await prisma.projectSubmission.findUnique({
      where: { id: projectId },
      
        include: {
          event: true, 
          team:true,
        },

      }
    );

    if (!project) {
      return res.status(404).json({ error: 'project not found' });
    }

    res.json(project);
  } catch (error) {
    console.error('Error fetching project:', error);
    res.status(500).json({ error: 'Failed to fetch project' });
  }
};

