import { Button } from 'BASE_UI/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from 'BASE_UI/card';
import { Input } from 'BASE_UI/input';
import { Label } from 'BASE_UI/label';
import { Separator } from 'BASE_UI/separator';
import { Text } from 'BASE_UI/text';
import { Link, useRouter } from 'expo-router';
import * as React from 'react';
import { type TextInput, View } from 'react-native';
import { SocialConnections } from '@/common/components/social-connections';
import { signUp } from '@/lib/auth';

export function SignUpForm() {
  const router = useRouter();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const passwordInputRef = React.useRef<TextInput>(null);
  const [error, setError] = React.useState<{ email?: string; password?: string }>({});

  async function onSubmit() {
    setIsLoading(true);
    setError({});

    try {
      const result = await signUp.email({
        email,
        password,
        name: email.split('@')[0], // Use email prefix as default name
      });

      if (result.error) {
        const isEmailError = result.error.message?.toLowerCase().includes('email');
        setError(isEmailError ? { email: result.error.message } : { password: result.error.message });
        return;
      }

      // Sign up successful - automatically signs in and redirects to (app)
      router.replace('/(app)');
    } catch (err) {
      console.error('Sign up error:', err);
      setError({ password: 'An unexpected error occurred. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  }

  function onEmailSubmitEditing() {
    passwordInputRef.current?.focus();
  }

  return (
    <View className="gap-6">
      <Card className="border-border/0 shadow-none sm:border-border sm:shadow-sm sm:shadow-black/5">
        <CardHeader>
          <CardTitle className="text-center text-xl sm:text-left">Create your account</CardTitle>
          <CardDescription className="text-center sm:text-left">
            Welcome! Please fill in the details to get started.
          </CardDescription>
        </CardHeader>
        <CardContent className="gap-6">
          <View className="gap-6">
            <View className="gap-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                autoCapitalize="none"
                autoComplete="email"
                keyboardType="email-address"
                onChangeText={setEmail}
                onSubmitEditing={onEmailSubmitEditing}
                placeholder="m@example.com"
                returnKeyType="next"
                submitBehavior="submit"
                value={email}
              />
              {error.email ? (
                <Text className="text-sm font-medium text-destructive">{error.email}</Text>
              ) : null}
            </View>
            <View className="gap-1.5">
              <View className="flex-row items-center">
                <Label htmlFor="password">Password</Label>
              </View>
              <Input
                onChangeText={setPassword}
                onSubmitEditing={onSubmit}
                ref={passwordInputRef}
                returnKeyType="send"
                secureTextEntry
                value={password}
              />
              {error.password ? (
                <Text className="text-sm font-medium text-destructive">{error.password}</Text>
              ) : null}
            </View>
            <Button className="w-full" disabled={isLoading} onPress={onSubmit}>
              <Text>{isLoading ? 'Creating account...' : 'Continue'}</Text>
            </Button>
          </View>
          <Text className="text-center text-sm">
            Already have an account?{' '}
            <Link className="text-sm underline underline-offset-4" dismissTo href="/(auth)/sign-in">
              Sign in
            </Link>
          </Text>
          <View className="flex-row items-center">
            <Separator className="flex-1" />
            <Text className="px-4 text-sm text-muted-foreground">or</Text>
            <Separator className="flex-1" />
          </View>
          <SocialConnections />
        </CardContent>
      </Card>
    </View>
  );
}
