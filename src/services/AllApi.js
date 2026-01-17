import { BaseUrl } from "./BaseUrl";
import CommonApi from "./CommonApi";

export const addPost=async(reqBody)=>{
   return await CommonApi('post',BaseUrl+'/api/posts',reqBody)
}

export const getPosts=async()=>{
   return await CommonApi('get',BaseUrl+'/api/posts',"")
}

export const getPostById=async(id)=>{
   return await CommonApi('get',BaseUrl+`/api/posts/${id}`,"")
}

export const updatePostById=async(id,reqBody)=>{
   return await CommonApi('put',BaseUrl+`/api/posts/${id}`,reqBody)
}

export const deletePostById=async(id)=>{
   return await CommonApi('delete',BaseUrl+`/api/posts/${id}`,"")
}
