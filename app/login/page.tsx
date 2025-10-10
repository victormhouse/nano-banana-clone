'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { GitHubLogoIcon } from '@radix-ui/react-icons'

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isLoading, setIsLoading] = useState(false)
  const error = searchParams.get('error')

  const handleGitHubLogin = async () => {
    setIsLoading(true)
    try {
      window.location.href = '/api/auth/github'
    } catch (error) {
      console.error('Login error:', error)
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-900">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">登录到应用</CardTitle>
          <CardDescription>
            使用您的 GitHub 账号登录
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && (
            <div className="rounded-md bg-red-50 p-4">
              <p className="text-sm text-red-800">
                登录失败: {decodeURIComponent(error)}
              </p>
            </div>
          )}

          <Button
            onClick={handleGitHubLogin}
            disabled={isLoading}
            className="w-full"
            variant="outline"
          >
            <GitHubLogoIcon className="mr-2 h-4 w-4" />
            {isLoading ? '登录中...' : '使用 GitHub 登录'}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}