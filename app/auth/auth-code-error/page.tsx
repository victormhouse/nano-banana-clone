import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

export default function AuthCodeErrorPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-900">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-red-600">认证失败</CardTitle>
          <CardDescription>
            GitHub 登录过程中出现错误
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-md bg-yellow-50 p-4">
            <h3 className="text-sm font-medium text-yellow-800">可能的原因：</h3>
            <ul className="mt-2 text-sm text-yellow-700 list-disc list-inside">
              <li>GitHub OAuth 应用未正确配置</li>
              <li>重定向 URL 设置不正确</li>
              <li>用户拒绝了授权请求</li>
              <li>Supabase 项目配置问题</li>
            </ul>
          </div>

          <div className="space-y-2">
            <Button asChild className="w-full">
              <Link href="/login">
                重新尝试登录
              </Link>
            </Button>
            <Button variant="outline" asChild className="w-full">
              <Link href="/">
                返回首页
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}