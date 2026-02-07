import React, { useEffect, useState } from 'react'
import { useAxios } from '../hooks/useAxios';
import useAuth from '../hooks/useAuth';

export default function ProfilePage() {

  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { api } = useAxios();
  const { auth } = useAuth();

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true)
      try {
        const response = await api.get(`${import.meta.env.VITE_SERVER_BASE_URL}/profile/${auth?.user?.id}`);
        setUser(response?.data.user)
        setPosts(response?.data.posts)
      } catch (err) {
        setError(err)
      }finally{
        setLoading(false)
      }
    }
    fetchProfile();
  }, [api, auth?.user?.id])

   if(loading){
    return <div>Fetching Your Data</div>
   }

  return (
    <div>
      {user?.firstName}
    </div>
  )
}
