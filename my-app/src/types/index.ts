// Тип для ответа API
export interface IApiResponse<T> {
  data?: T;
  error?: string;
}

// Интерфейс поста
export interface IPost {
  id: number;
  title: string;
  body: string;
  userId: number;
}

// Интерфейс пользователя
export interface IUser {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

// Интерфейс комментария
export interface IComment {
  id: number;
  postId: number;
  name: string;
  email: string;
  body: string;
}

// Полный пост с деталями
export interface IPostWithDetails extends IPost {
  user?: IUser;
  comments?: IComment[];
}

// Query параметры для постов
export interface IPostQueryParams {
  _page?: number;
  _limit?: number;
  userId?: number;
  q?: string;
}