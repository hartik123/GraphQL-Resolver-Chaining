export const postResolvers = {
  Query: {
    posts: (_, __, { dataSources }) => {
      return dataSources.PostAPI.getPosts();
    },
    post: (parent, { id }, { dataSources }, info) => {
      // console.log(parent, args, contextValue, info);
      return dataSources.PostAPI.getPostById(id);
    },
  },
  Post: {
    comments: (parent, _, {dataSources}) => {
      // console.log(parent);
      return dataSources.CommentAPI.getCommentsByPostId(parent.id);
    },
  },
};
