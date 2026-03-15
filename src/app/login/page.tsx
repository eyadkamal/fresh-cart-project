"use client";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { loginSchema, loginSchemaType } from "@/schema/login.shema";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import {signIn} from "next-auth/react";

export default function login() {
  let router = useRouter();

  let form = useForm<loginSchemaType>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });

  let { handleSubmit } = form;

  async function handleLogin(values: loginSchemaType) {
    console.log(values);
  let res = await signIn("credentials",{
    email : values.email ,
    password : values.password,
    redirect: false ,
    callbackUrl : "/",
  })
  console.log(res);
  if(res?.ok){
     toast.success("you login successfuly", {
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
          })
          window.location.href = "/"
  }else{
     toast.error(res?.error, {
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
  }
   
  }

  return (
    <>
      <div className="w-[50%] mx-auto my-7">
        <form onSubmit={handleSubmit(handleLogin)}>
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

          <p className="text-center mb-3">
            You do not have a account :{" "}
            <Link href="/register" className="text-red-200">
              Register
            </Link>
          </p>
          <Button
            className="px-6 py-2 w-full rounded-xl bg-violet-500 text-white transition-all duration-300 ease-in-out hover:bg-violet-600 hover:shadow-lg hover:shadow-violet-500/30 active:scale-95"
            type="submit"
          >
            login
          </Button>
        </form>
      </div>
    </>
  );
}


 // axios
    //   .post("https://ecommerce.routemisr.com/api/v1/auth/signin", values)
    //   .then((res) => {
    //     console.log(res);
    //     if (res.data.message.toLowerCase() === "success") {
    //       toast.success("you login successfuly", {
    //         duration: 3000,
    //         position: "top-center",
    //         className: "bg-violet-100 text-white border-none",
    //         style: {
    //           background: "#f5f3ff",
    //           color: "#5b21b6",
    //           border: "1px solid #ddd6fe",
    //           borderRadius: "10px",
    //           boxShadow: "0 4px 12px rgba(124, 58, 237, 0.15)",
    //           padding: "14px 18px",
    //         },
    //       });
    //       router.push("/");
    //     }
    //   })
    //   .catch((err) => {
    //     toast.error(err.response.data.message, {
    //       duration: 3000,
    //       position: "top-center",
    //       style: {
    //         background: "#f5f3ff",
    //         color: "#5b21b6",
    //         border: "1px solid #ddd6fe",
    //         borderRadius: "10px",
    //         boxShadow: "0 4px 12px rgba(124, 58, 237, 0.15)",
    //         padding: "14px 18px",
    //       },
    //     });
    //   });