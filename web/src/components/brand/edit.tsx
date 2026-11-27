"use client"

import { EditProductInput, EditProductSchema } from "@/lib/validation/product"
import {
Field,
FieldDescription,
FieldError,
FieldGroup,
FieldLabel,
FieldLegend,
FieldSet
} from "../ui/field"
import { useMutation, useQuery } from "@tanstack/react-query"
import { useForm } from "@tanstack/react-form-nextjs"
import { Input } from "../ui/input"
import { Brand } from "@/lib/types"
import { Button } from "../ui/button"
import { useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { BrandInput, BrandSchema } from "@/lib/validation/brand"




export default function EditForm({id}:{id:string}){

    const queryClient = useQueryClient();
    const router = useRouter();



        const {data:brand} = useQuery <Brand> ({
            queryKey:["brand",id],
            queryFn:async ()=>{
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/brand/${id}`,{
                method:"GET",
                credentials: "include"
            })
            if (!res.ok) throw new Error("Brand not found")
            return (await res.json()).data
            }
        })


    const mutation = useMutation({
        mutationFn:async (values:BrandInput)=>{

            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/brand/${id}`,{
                method: "PUT",
                headers:{"Content-Type":"application/json"},
                body: JSON.stringify(values),
                credentials: "include"
            })

            if(!res.ok) throw new Error("failed to save brand")
            return res.json() 

        },
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["brand"] })
          router.push("/dashboard/brand")
          toast.success("brand success update")
        },
        onError: (error) => {
          toast.error(error.message)
        },

    })

    const defaultValues : BrandInput = {
        name: brand?.name ?? ""
    }

    const form = useForm({
        defaultValues,
        validators:{ onSubmit: BrandSchema},
        onSubmit:async ({value})=>{
            await mutation.mutateAsync(value)
        }
    })


    return(
        <div>
            <form
            onSubmit={(e)=>{
                e.preventDefault()
                form.handleSubmit()
            }}
            className="w-full h-screen flex  justify-center"
            >
                <FieldSet className="w-full max-w-xl">
                <FieldLegend>Create Brand</FieldLegend>
                <FieldDescription>
                    Create Your New Excelent Brand
                </FieldDescription>
                <FieldGroup>
                    <form.Field name="name">
                      {(field) => {
                        const isInvalid =
                          field.state.meta.isTouched && !field.state.meta.isValid
                        return (
                          <Field data-invalid={isInvalid}>
                            <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                            <Input
                              id={field.name}
                              name={field.name}
                              type="text"
                              value={field.state.value}
                              onBlur={field.handleBlur}
                              onChange={(e) => field.handleChange(e.target.value)}
                              aria-invalid={isInvalid}
                            />
                            {isInvalid && <FieldError errors={field.state.meta.errors} />}
                          </Field>
                        )
                      }}
                    </form.Field>
               
                    <Button type="submit">Edit</Button>
                </FieldGroup>

                </FieldSet>
            </form>
        </div>
    )

}