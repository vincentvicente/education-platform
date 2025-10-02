import api from './api';

export interface ChildData {
  id?: string;
  name: string;
  age: number;
  gender: string;
  residence: string;
  educationBackground?: string;
  educationGoal?: string;
}

export interface ChildResponse extends ChildData {
}

export interface ChildrenResponse {
  content: ChildData[];
}

const childService = {
  // 获取当前用户的所有孩子
  getChildren: async (): Promise<ChildData[]> => {
    const response = await api.get<ChildData[]>('/children');
    return response.data;
  },
  
  // 获取单个孩子信息
  getChild: async (childId: string): Promise<ChildData> => {
    const response = await api.get<ChildData>(`/children/${childId}`);
    return response.data;
  },
  
  // 创建孩子信息
  createChild: async (childData: ChildData): Promise<ChildData> => {
    const response = await api.post<ChildData>('/children', childData);
    return response.data;
  },
  
  // 更新孩子信息
  updateChild: async (childId: string, childData: Partial<ChildData>): Promise<ChildData> => {
    const response = await api.put<ChildData>(`/children/${childId}`, childData);
    return response.data;
  },
  
  // 删除孩子信息
  deleteChild: async (childId: string): Promise<void> => {
    await api.delete(`/children/${childId}`);
  }
};

export default childService;
