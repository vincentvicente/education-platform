import { useState, useEffect } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, AlertCircle, Loader2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import WeChatQRCode from "@/components/WeChatQRCode";
import useAuth from "@/hooks/useAuth";
import { Alert, AlertDescription } from "@/components/ui/alert";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isLoading, error, clearError } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginMethod, setLoginMethod] = useState<"email" | "wechat">("email");
  
  // 根据URL参数自动选择登录选项
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const tab = searchParams.get("tab");
    
    if (tab === "wechat") {
      setLoginMethod("wechat");
    }
  }, [location]);

  useEffect(() => {
    // 每次组件挂载时清除之前的错误
    return () => {
      clearError();
    };
  }, [clearError]);
  
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await login({ email, password });
      // 登录成功后跳转到首页
      navigate("/");
    } catch (err) {
      console.error("登录失败", err);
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
          <CardTitle className="text-2xl text-center font-bold">账户登录</CardTitle>
          <CardDescription className="text-center">
            请选择登录方式
          </CardDescription>
          <Tabs value={loginMethod} className="w-full" onValueChange={(value) => setLoginMethod(value as "email" | "wechat")}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="email">账号密码登录</TabsTrigger>
              <TabsTrigger value="wechat">微信扫码登录</TabsTrigger>
            </TabsList>
            <TabsContent value="email" className="mt-4">
              {error && (
                <Alert variant="destructive" className="mb-4">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">邮箱</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="请输入您的邮箱" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={isLoading}
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">密码</Label>
                    <Link to="/forgot-password" className="text-sm text-education-blue hover:underline">
                      忘记密码?
                    </Link>
                  </div>
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="请输入密码" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={isLoading}
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full bg-education-gradient"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      登录中...
                    </>
                  ) : "登录"}
                </Button>
              </form>
              <div className="mt-4 text-center text-sm">
                还没有账户? {" "}
                <Link to="/register" className="text-education-blue hover:underline">
                  点击注册
                </Link>
              </div>
            </TabsContent>
            
            <TabsContent value="wechat" className="mt-4">
              <div className="py-4 flex justify-center">
                <WeChatQRCode 
                  onSuccess={() => {
                    console.log("微信登录成功");
                    navigate("/");
                  }}
                />
              </div>

            </TabsContent>
          </Tabs>
        </CardHeader>
      </Card>
    </div>
  );
};

export default Login;
