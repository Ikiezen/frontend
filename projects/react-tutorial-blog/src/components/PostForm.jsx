import React, {useState} from "react";
import MyButton from './UI/button/MyButton';
import MyInput from './UI/input/MyInput';

const PostForm = ({create}) => {
    const [post, setPost] = useState({title:'', body:''});

	const addNewPost = (e) =>
	{
		e.preventDefault();
        const NewPost = {
            ...post, id: Date.now()  
        }
        create(NewPost)
		setPost({title:'', body:''});
	}

    return (
        <form>
            <MyInput
                onChange={e => setPost({ ...post, title: e.target.value })}
                value={post.title}
                type="text"
                placeholder="Header"
            />
            <MyInput
                onChange={e => setPost({ ...post, body: e.target.value })}
                value={post.body}
                type="text"
                placeholder="Body"
            />
            <MyButton onClick={addNewPost}>Create Post</MyButton>
        </form>
    );
};

export default PostForm;