import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { QrCode } from "lucide-react";

interface WeChatQRCodeProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

const WeChatQRCode = ({ onSuccess, onCancel }: WeChatQRCodeProps) => {
  const [showQrCode, setShowQrCode] = useState(false);
  const navigate = useNavigate();

  const handleStartScan = () => {
    setShowQrCode(true);
  };

  const handleCancel = () => {
    setShowQrCode(false);
    if (onCancel) {
      onCancel();
    }
  };

  // 示例二维码图片 URL（实际项目中应从后端获取）
  const qrCodeImageUrl = "data:image/png;base64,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";

  return (
    <Card className="w-full max-w-xs mx-auto">
      <CardHeader className="pb-2">
        <CardTitle className="text-center text-lg">微信扫码登录</CardTitle>
        <CardDescription className="text-center text-xs">
          请使用微信扫描二维码登录
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center space-y-4">
        {!showQrCode ? (
          <Button 
            className="w-full bg-[#07C160] text-white hover:bg-[#07C160]/90"
            onClick={handleStartScan}
          >
            <QrCode className="mr-2 h-4 w-4" />
            显示二维码
          </Button>
        ) : (
          <>
            <div className="relative w-48 h-48 border-2 border-[#07C160] rounded-md overflow-hidden flex items-center justify-center">
              <img 
                src={qrCodeImageUrl} 
                alt="微信登录二维码" 
                className="w-full h-full object-contain"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <div className="text-white text-center bg-black/60 p-3 rounded">
                  <div className="text-sm">功能开发中</div>
                  <div className="text-xs mt-1">接口待对接</div>
                </div>
              </div>
            </div>
          </>
        )}
      </CardContent>
      <CardFooter className="flex justify-center">
        {showQrCode && (
          <Button 
            variant="outline" 
            className="w-full"
            onClick={handleCancel}
          >
            取消
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

export default WeChatQRCode;