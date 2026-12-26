import * as React from "react";
import { EyeIcon, EyeSlashIcon, XCircleIcon } from "@phosphor-icons/react";
import { useForm } from "@tanstack/react-form";
import { useNavigate } from "@tanstack/react-router";
import { z } from "zod";

import { Alert, AlertDescription, AlertTitle } from "@monorepo/ui/components/alert";
import { PendingLabel } from "@/components/pending-label";
import { Button } from "@monorepo/ui/components/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@monorepo/ui/components/field";
import { Input } from "@monorepo/ui/components/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@monorepo/ui/components/input-group";

import { authClient } from "../auth-client";

type AuthMode = "sign-in" | "sign-up";

const signInSchema = z.object({
  name: z.string(),
  email: z.email("Enter a valid email address."),
  password: z.string().min(1, "Enter your password."),
});

const signUpSchema = signInSchema.extend({
  name: z.string().trim().min(1, "Enter your name."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export function LoginForm() {
  const navigate = useNavigate();
  const [mode, setMode] = React.useState<AuthMode>("sign-in");
  const [authError, setAuthError] = React.useState<string>();
  const [showPassword, setShowPassword] = React.useState(false);
  const isSignUp = mode === "sign-up";

  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
    validators: {
      onSubmit: isSignUp ? signUpSchema : signInSchema,
    },
    onSubmit: async ({ value }) => {
      setAuthError(undefined);

      const result = isSignUp
        ? await authClient.signUp.email({
            name: value.name.trim(),
            email: value.email,
            password: value.password,
          })
        : await authClient.signIn.email({
            email: value.email,
            password: value.password,
          });

      if (result.error) {
        setAuthError(result.error.message ?? "Authentication failed.");

        return;
      }

      await navigate({ to: "/" });
    },
  });

  function changeMode() {
    setAuthError(undefined);
    setShowPassword(false);
    form.reset();
    setMode(isSignUp ? "sign-in" : "sign-up");
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold">
        {isSignUp ? "Create an account" : "Sign in to Platform"}
      </h1>
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          event.stopPropagation();
          void form.handleSubmit();
        }}
      >
        {authError && (
          <Alert variant="destructive" className="mb-6">
            <XCircleIcon aria-hidden="true" />
            <AlertTitle>{isSignUp ? "Unable to create account" : "Unable to sign in"}</AlertTitle>
            <AlertDescription>{authError}</AlertDescription>
          </Alert>
        )}
        <FieldGroup>
          {isSignUp && (
            <form.Field name="name">
              {(field) => {
                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) => field.handleChange(event.target.value)}
                      autoComplete="name"
                      autoFocus
                      aria-required="true"
                      aria-invalid={isInvalid}
                      aria-describedby={isInvalid ? `${field.name}-error` : undefined}
                    />
                    {isInvalid && (
                      <FieldError id={`${field.name}-error`} errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            </form.Field>
          )}
          <form.Field name="email">
            {(field) => {
              const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    type="email"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    autoFocus
                    aria-required="true"
                    aria-invalid={isInvalid}
                    aria-describedby={isInvalid ? `${field.name}-error` : undefined}
                  />
                  {isInvalid && (
                    <FieldError id={`${field.name}-error`} errors={field.state.meta.errors} />
                  )}
                </Field>
              );
            }}
          </form.Field>
          <form.Field name="password">
            {(field) => {
              const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      id={field.name}
                      name={field.name}
                      type={showPassword ? "text" : "password"}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) => field.handleChange(event.target.value)}
                      autoComplete={isSignUp ? "new-password" : "current-password"}
                      autoCapitalize="none"
                      spellCheck={false}
                      aria-required="true"
                      aria-invalid={isInvalid}
                      aria-describedby={
                        isInvalid
                          ? `${field.name}-error`
                          : isSignUp
                            ? `${field.name}-hint`
                            : undefined
                      }
                    />
                    <InputGroupAddon align="inline-end">
                      <InputGroupButton
                        size="icon-xs"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
                      </InputGroupButton>
                    </InputGroupAddon>
                  </InputGroup>
                  {isSignUp && !isInvalid && (
                    <FieldDescription id={`${field.name}-hint`}>
                      At least 8 characters
                    </FieldDescription>
                  )}
                  {isInvalid && (
                    <FieldError id={`${field.name}-error`} errors={field.state.meta.errors} />
                  )}
                </Field>
              );
            }}
          </form.Field>
          <form.Subscribe selector={(state) => state.isSubmitting}>
            {(isSubmitting) => (
              <>
                <Button type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
                  <PendingLabel pending={isSubmitting}>
                    {isSignUp ? "Sign up" : "Sign in"}
                  </PendingLabel>
                </Button>
                <p className="text-sm text-muted-foreground">
                  {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
                  <Button
                    type="button"
                    disabled={isSubmitting}
                    variant="link"
                    className="-mx-2.5"
                    onClick={changeMode}
                  >
                    {isSignUp ? "Sign in" : "Sign up"}
                  </Button>
                </p>
              </>
            )}
          </form.Subscribe>
        </FieldGroup>
      </form>
    </div>
  );
}
