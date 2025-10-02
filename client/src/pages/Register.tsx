import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, AlertCircle, Loader2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { QrCode } from "lucide-react";
import useAuth from "@/hooks/useAuth";
import { Alert, AlertDescription } from "@/components/ui/alert";

const Register = () => {
  const navigate = useNavigate();
  const { register, isLoading, error, clearError } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    // 每次组件挂载时清除之前的错误
    return () => {
      clearError();
    };
  }, [clearError]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // 当用户输入时清除验证错误
    setValidationError(null);
  };

  const validatePhone = (phone: string) => {
    // 移除所有非数字字符
    const cleanedPhone = phone.replace(/\D/g, '');
    
    // 检查是否为11位数字，以1开头
    if (cleanedPhone.length !== 11) {
      return false;
    }
    
    // 简单的中国大陆手机号验证（11位数字）
    const phoneRegex = /^1\d{10}$/;
    return phoneRegex.test(cleanedPhone);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);
    
    // 验证所有必填字段
    if (!formData.name || !formData.email || !formData.phone || !formData.password) {
      setValidationError("请填写所有必填信息");
      return;
    }

    // 验证手机号格式
    if (!validatePhone(formData.phone)) {
      setValidationError("请输入有效的11位手机号码");
      return;
    }

    // 验证密码一致性
    if (formData.password !== formData.confirmPassword) {
      setValidationError("两次输入的密码不一致，请重新输入");
      return;
    }
    
    // 验证用户协议同意
    if (!agreedTerms) {
      setValidationError("请阅读并同意用户协议和隐私政策");
      return;
    }
    
    try {
      // 清理手机号码，移除非数字字符
      const cleanedPhone = formData.phone.replace(/\D/g, '');
      
      // 调用注册API
      await register({
        name: formData.name,
        email: formData.email,
        phone_number: cleanedPhone, 
        password: formData.password
      });
      
      // 注册成功后跳转到首页
      navigate("/");
    } catch (err) {
      console.error("注册失败", err);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-hero-gradient px-4 relative">
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-4 left-4 md:top-8 md:left-8"
        onClick={() => navigate("/")}
      >
        <ArrowLeft className="h-5 w-5" />
        <span className="sr-only">返回主页</span>
      </Button>
      
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl text-center font-bold">注册账户</CardTitle>
          <CardDescription className="text-center">
            请填写以下信息完成账户注册
          </CardDescription>
        </CardHeader>
        <CardContent>
          {(error || validationError) && (
            <Alert variant="destructive" className="mb-4">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error || validationError}</AlertDescription>
            </Alert>
          )}
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">姓名</Label>
              <Input
                id="name"
                name="name"
                placeholder="请输入您的姓名"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">邮箱</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="请输入您的邮箱"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">电话</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder="请输入您的电话号码"
                value={formData.phone}
                onChange={handleChange}
                required
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">密码</Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="请设置密码"
                value={formData.password}
                onChange={handleChange}
                required
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">确认密码</Label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                placeholder="请再次输入密码"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                disabled={isLoading}
              />
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="terms" 
                checked={agreedTerms}
                onCheckedChange={(checked) => setAgreedTerms(checked as boolean)}
                disabled={isLoading}
              />
              <label
                htmlFor="terms"
                className="text-sm text-muted-foreground cursor-pointer"
              >
                我已阅读并同意
                <Link to="/terms" className="text-education-blue hover:underline ml-1">
                  用户协议
                </Link>
                和
                <Link to="/privacy" className="text-education-blue hover:underline ml-1">
                  隐私政策
                </Link>
              </label>
            </div>
            <Button 
              type="submit" 
              className="w-full bg-education-gradient" 
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  注册中...
                </>
              ) : "注册"}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4">
          <div className="text-center text-sm">
            已有账户？{" "}
            <Link to="/login" className="text-education-blue hover:underline">
              立即登录
            </Link>
          </div>
          <div className="text-center text-sm">
            或者{" "}
            <Link to="/#create" className="text-education-blue hover:underline">
              通过问卷注册
            </Link>
          </div>
          <div className="relative w-full">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                或者
              </span>
            </div>
          </div>
          <div className="flex flex-col space-y-2">
            <Button 
              variant="outline" 
              className="w-full bg-[#07C160] text-white hover:bg-[#07C160]/90"
              onClick={() => navigate("/login?tab=wechat")}
            >
              <QrCode className="mr-2 h-5 w-5" />
              使用微信扫码注册
            </Button>
            <div className="text-center text-xs text-muted-foreground mt-1">
              点击后将跳转到微信扫码页面
            </div>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};

export default Register;
