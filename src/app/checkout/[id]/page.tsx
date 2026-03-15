"use client";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {checkoutSchema} from "../../../schema/checkout.schema";
import {checkoutSchemaType} from "../../../schema/checkout.schema";
import Link from "next/link";
import { useParams,useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import {checkPayment} from "../../../CheckOutActions/checkout.actions";
import { zodResolver } from "@hookform/resolvers/zod";


export default function CheckOut() {

let {id} : {id:string} = useParams()
console.log(id)


  let router = useRouter();


  let form = useForm<checkoutSchemaType>({
    defaultValues: {

      details: "",
      phone: "",
      city: "",
      
    },
    resolver: zodResolver(checkoutSchema),
  });

  let { handleSubmit } = form;

  async function handleCheckOut(values : checkoutSchemaType) {
    console.log(values);
    
 const res =await checkPayment(id  ,values )
   if(res.status == "success"){
    router.push(res.session.url)
   }

   
  }

  return (
    <>
      <div className="w-[50%] mx-auto my-7">
        <h2 className="text-center font-bold text-2xl ">CheckOut :</h2>
        <form onSubmit={handleSubmit(handleCheckOut)}>
          <FieldGroup className="my-5">
            <Controller
              name="details"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>details :</FieldLabel>
                  <Input
                    autoComplete="on"
                    type="text"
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
                  <FieldLabel>phone :</FieldLabel>
                  <Input
                    autoComplete="on"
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

          <FieldGroup className="my-5">
            <Controller
              name="city"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>city :</FieldLabel>
                  <Input
                    autoComplete="on"
                    type="text"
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

        
          <Button
            className="px-6 py-2 w-full rounded-xl bg-violet-500 text-white transition-all duration-300 ease-in-out hover:bg-violet-600 hover:shadow-lg hover:shadow-violet-500/30 active:scale-95"
            type="submit"
          >
            pay now !
          </Button>
        </form>
      </div>
    </>
  );
}


 
