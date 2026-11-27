"use client"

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
import { Category } from "@/lib/types"
import { Button } from "../ui/button"
import { useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { CategoryInput, CategorySchema } from "@/lib/validation/category"




export default function EditForm({id}:{id:string}){

    const queryClient = useQueryClient();
    const router = useRouter();



        const {data:brand} = useQuery <Category> ({
            queryKey:["brand",id],
            queryFn:async ()=>{
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/category/${id}`,{
                method:"GET",
                credentials: "include"
            })
            if (!res.ok) throw new Error("Category not found")
            return (await res.json()).data
            }
        })


    const mutation = useMutation({
        mutationFn:async (values:CategoryInput)=>{

            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/category/${id}`,{
                method: "PUT",
                headers:{"Content-Type":"application/json"},
                body: JSON.stringify(values),
                credentials: "include"
            })

            if(!res.ok) throw new Error("failed to save category")
            return res.json() 

        },
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["category"] })
          router.push("/dashboard/category")
          toast.success("category success update")
        },
        onError: (error) => {
          toast.error(error.message)
        },

    })

    const defaultValues : CategoryInput = {
        name: brand?.name ?? ""
    }

    const form = useForm({
        defaultValues,
        validators:{ onSubmit: CategorySchema},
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
                <FieldLegend>Create Category</FieldLegend>
                <FieldDescription>
                    Create Your New Excelent Category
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