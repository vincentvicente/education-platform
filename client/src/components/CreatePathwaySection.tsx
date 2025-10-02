import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import useAuth from "@/hooks/useAuth";
import childService from "@/services/childService";

const CreatePathwaySection = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    // 用户基本信息
    userName: "",
    userEmail: "",
    userPhone: "",
    userPassword: "",
    userConfirmPassword: "",
    // 孩子信息
    childName: "",
    childAge: "",
    gender: "",
    location: "",
    educationBackground: "",
    educationGoal: ""
  });

  const steps = [
    { id: 1, title: "用户信息", active: true },
    { id: 2, title: "孩子信息", active: false },
    { id: 3, title: "教育背景", active: false },
    { id: 4, title: "目标规划", active: false }
  ];

  const handleNext = async () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      // 最后一步，提交数据
      await handleSubmit();
    }
  };

  const handleSubmit = async () => {
    // 验证用户信息
    if (!formData.userName || !formData.userEmail || !formData.userPhone || !formData.userPassword) {
      alert("请填写所有用户信息");
      return;
    }

    if (formData.userPassword !== formData.userConfirmPassword) {
      alert("两次输入的密码不一致");
      return;
    }

    // 验证孩子信息
    if (!formData.childName || !formData.childAge || !formData.gender || !formData.location) {
      alert("请填写所有孩子信息");
      return;
    }

    setIsSubmitting(true);
    try {
      // 1. 注册用户
      const userData = {
        name: formData.userName,
        email: formData.userEmail,
        phone_number: formData.userPhone.replace(/\D/g, ''), // 清理手机号
        password: formData.userPassword
      };

      const registerResponse = await fetch('http://localhost:3006/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData)
      });

      if (!registerResponse.ok) {
        const errorData = await registerResponse.json();
        throw new Error(errorData.message || '注册失败');
      }

      const authData = await registerResponse.json();
      
      // 2. 保存认证信息
      localStorage.setItem('token', authData.token);
      localStorage.setItem('user', JSON.stringify(authData.user));

      // 3. 保存孩子信息
      const childResponse = await fetch('http://localhost:3006/api/children', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authData.token}`
        },
        body: JSON.stringify({
          name: formData.childName,
          age: parseInt(formData.childAge),
          gender: formData.gender as 'male' | 'female' | 'other',
          current_residence: formData.location,
          education_background: formData.educationBackground,
          education_goal: formData.educationGoal
        })
      });

      if (!childResponse.ok) {
        throw new Error('保存孩子信息失败');
      }

      alert("注册成功！教育路径已创建。");
      
      // 4. 重置表单
      setFormData({
        userName: "",
        userEmail: "",
        userPhone: "",
        userPassword: "",
        userConfirmPassword: "",
        childName: "",
        childAge: "",
        gender: "",
        location: "",
        educationBackground: "",
        educationGoal: ""
      });
      setCurrentStep(1);
      
      // 5. 刷新页面以更新认证状态
      window.location.reload();
    } catch (error) {
      console.error("注册失败:", error);
      alert(error.message || "注册失败，请稍后重试");
    } finally {
      setIsSubmitting(false);
    }
  };



  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <section id="create" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            创建 <span className="text-education-blue">您孩子的教育路径</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            填写您孩子的一些关键信息，以生成个性化的
            教育路径和差距分析。
          </p>
        </div>

        <Card className="shadow-xl border-0">
          <CardHeader className="bg-education-light-blue">
            <div className="flex justify-center space-x-8">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full text-sm font-semibold ${
                    currentStep >= step.id 
                      ? 'bg-education-blue text-white' 
                      : 'bg-gray-200 text-gray-500'
                  }`}>
                    {step.id}
                  </div>
                  <span className={`ml-3 text-sm font-medium ${
                    currentStep >= step.id ? 'text-education-blue' : 'text-gray-500'
                  }`}>
                    {step.title}
                  </span>
                  {index < steps.length - 1 && (
                    <div className={`w-12 h-0.5 mx-4 ${
                      currentStep > step.id ? 'bg-education-blue' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </CardHeader>

          <CardContent className="p-8">
            {currentStep === 1 && (
              <div className="space-y-6">
                <CardTitle className="text-center mb-8">用户信息</CardTitle>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="userName">姓名 *</Label>
                    <Input 
                      id="userName"
                      placeholder="请输入您的姓名"
                      value={formData.userName}
                      onChange={(e) => setFormData({...formData, userName: e.target.value})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="userEmail">邮箱 *</Label>
                    <Input 
                      id="userEmail"
                      type="email"
                      placeholder="请输入您的邮箱"
                      value={formData.userEmail}
                      onChange={(e) => setFormData({...formData, userEmail: e.target.value})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="userPhone">手机号 *</Label>
                    <Input 
                      id="userPhone"
                      type="tel"
                      placeholder="请输入您的手机号"
                      value={formData.userPhone}
                      onChange={(e) => setFormData({...formData, userPhone: e.target.value})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="userPassword">密码 *</Label>
                    <Input 
                      id="userPassword"
                      type="password"
                      placeholder="请设置密码"
                      value={formData.userPassword}
                      onChange={(e) => setFormData({...formData, userPassword: e.target.value})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="userConfirmPassword">确认密码 *</Label>
                    <Input 
                      id="userConfirmPassword"
                      type="password"
                      placeholder="请再次输入密码"
                      value={formData.userConfirmPassword}
                      onChange={(e) => setFormData({...formData, userConfirmPassword: e.target.value})}
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <CardTitle className="text-center mb-8">孩子信息</CardTitle>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="childName">孩子姓名 *</Label>
                    <Input 
                      id="childName"
                      placeholder="请输入孩子姓名"
                      value={formData.childName}
                      onChange={(e) => setFormData({...formData, childName: e.target.value})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="childAge">孩子年龄 *</Label>
                    <Input 
                      id="childAge"
                      type="number"
                      placeholder="请输入年龄"
                      value={formData.childAge}
                      onChange={(e) => setFormData({...formData, childAge: e.target.value})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gender">性别 *</Label>
                    <Select onValueChange={(value) => setFormData({...formData, gender: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="请选择性别" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">男</SelectItem>
                        <SelectItem value="female">女</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">目前居住地 *</Label>
                    <Select onValueChange={(value) => setFormData({...formData, location: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="请选择居住地" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="china">中国</SelectItem>
                        <SelectItem value="usa">美国</SelectItem>
                        <SelectItem value="other">其他</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-6">
                <CardTitle className="text-center mb-8">教育背景</CardTitle>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="educationBackground">教育背景描述</Label>
                    <textarea 
                      id="educationBackground"
                      className="w-full min-h-[120px] p-3 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-education-blue"
                      placeholder="请描述您孩子的教育背景，包括：&#10;- 当前就读学校类型（公立/私立/国际学校）&#10;- 学习成绩情况&#10;- 特长和兴趣&#10;- 学习习惯等"
                      value={formData.educationBackground}
                      onChange={(e) => setFormData({...formData, educationBackground: e.target.value})}
                    />
                  </div>
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-6">
                <CardTitle className="text-center mb-8">目标规划</CardTitle>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="educationGoal">教育目标规划</Label>
                    <textarea 
                      id="educationGoal"
                      className="w-full min-h-[120px] p-3 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-education-blue"
                      placeholder="请描述您对孩子的教育目标，包括：&#10;- 短期目标（1-2年）&#10;- 中期目标（3-5年）&#10;- 长期目标（5年以上）&#10;- 期望的升学路径&#10;- 特殊需求或考虑"
                      value={formData.educationGoal}
                      onChange={(e) => setFormData({...formData, educationGoal: e.target.value})}
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between items-center mt-8 pt-6 border-t">
              <Button 
                variant="outline" 
                onClick={handlePrev} 
                disabled={currentStep === 1}
                className="flex items-center space-x-2"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>上一步</span>
              </Button>
              
              <Button 
                onClick={handleNext} 
                disabled={currentStep === 3 && isSubmitting}
                className="bg-education-gradient text-white hover:opacity-90 flex items-center space-x-2"
              >
                {currentStep === 4 && isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>提交中...</span>
                  </>
                ) : (
                  <>
                    <span>{currentStep === 4 ? "提交" : "下一步"}</span>
                    <ChevronRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default CreatePathwaySection;