"use client";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { registerSchema, registerSchemaType } from "@/schema/register.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

export default function register() {
  let router = useRouter();

  let form = useForm<registerSchemaType>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
    resolver: zodResolver(registerSchema),
  });

  let { handleSubmit } = form;

  function handleRrgister(values: registerSchemaType) {
    console.log(values);

    axios
      .post("https://ecommerce.routemisr.com/api/v1/auth/signup", values)
      .then((res) => {
        console.log(res);
        if (res.data.message.toLowerCase() === "success") {
          toast.success("you registered successfuly", {
            duration: 3000,
            position: "top-center",
            className: "bg-violet-100 text-white border-none",
            style: {
              background: "#f5f3ff",
              color: "#5b21b6",
              border: "1px solid #ddd6fe",
              borderRadius: "10px",
              boxShadow: "0 4px 12px rgba(124, 58, 237, 0.15)",
              padding: "14px 18px",
            },
          });
          router.push("/login");
        }
      })
      .catch((err) => {
        toast.error(err.response.data.message, {
          duration: 3000,
          position: "top-center",
          style: {
            background: "#f5f3ff",
            color: "#5b21b6",
            border: "1px solid #ddd6fe",
            borderRadius: "10px",
            boxShadow: "0 4px 12px rgba(124, 58, 237, 0.15)",
            padding: "14px 18px",
          },
        });
      });
  }

  return (
    <>
      <div className="w-[50%] mx-auto my-7">
        <form onSubmit={handleSubmit(handleRrgister)}>
          <FieldGroup>
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Name :</FieldLabel>
                  <Input
                    aria-invalid={fieldState.invalid}
                    autoComplete="off"
                    type="text"
                    {...field}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          <FieldGroup className="my-5">
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Email :</FieldLabel>
                  <Input
                    autoComplete="off"
                    type="email"
                    {...field}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          <FieldGroup className="my-5">
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Password :</FieldLabel>
                  <Input
                    autoComplete="off"
                    type="password"
                    {...field}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          <FieldGroup className="my-5">
            <Controller
              name="rePassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>RePassword :</FieldLabel>
                  <Input
                    autoComplete="off"
                    type="password"
                    {...field}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          <FieldGroup className="my-5">
            <Controller
              name="phone"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Phone :</FieldLabel>
                  <Input
                    autoComplete="off"
                    type="tel"
                    {...field}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          <p className="text-center mb-3">
            You have a account :{" "}
            <Link href="/login" className="text-red-200">
              Login
            </Link>
          </p>

          <Button
            className="px-6 py-2 w-full rounded-xl bg-violet-500 text-white transition-all duration-300 ease-in-out hover:bg-violet-600 hover:shadow-lg hover:shadow-violet-500/30 active:scale-95"
            type="submit"
          >
            register
          </Button>
        </form>
      </div>
    </>
  );
}
