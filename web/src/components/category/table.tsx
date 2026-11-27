"use client"
import { Edit3Icon,Trash } from "lucide-react"
import {  FieldSet } from "@/components/ui/field"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table"
import { Button } from "../ui/button"
import Link from "next/link"
import { Category} from "@/lib/types"
import { useQueryClient,useMutation,useQuery } from "@tanstack/react-query"
import { toast } from "sonner"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "../ui/alert-dialog"





export function CategoryTable(){

  const queryClient = useQueryClient();

    const { data: category = [] } = useQuery<Category[]>({
      queryKey: ["category"],
      queryFn: async () => {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/category`,{
            method:"GET",
            credentials: "include"
        })
        if (!res.ok) throw new Error("failed to load category")
        const result = await res.json()
        return result.data
      },
    })

    const deleteMutation = useMutation({
      mutationFn: async (id:number)=>{
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/category/${id}`,{
          method: "DELETE",
          credentials: "include"
        })

        if(!res.ok){
          const body = await res.json().catch(()=> null)
          throw new Error(body?.message ?? "failed to delete category")
        }
        return res.json().catch(()=>null)
      },
      onSuccess:()=>{
        toast.message("delete category success")
        queryClient.invalidateQueries({queryKey: ["category"]})
      },
      onError:(error)=>{
        toast.error(error.message)
      }
    })
    
    
    return(
        <div>
                    <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[100px]">Id</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {category.map((c) => (
                      <TableRow key={c.id}>
                        <TableCell>{c.id}</TableCell>
                        <TableCell>{c.name}</TableCell>
                        <TableCell>
                            {
                                <FieldSet className=" flex flex-row gap-3"> 
                                <Button nativeButton={false} size={"sm"} variant={"destructive"} render={<Link href={`category/${c.id}/edit`}/>}> <Edit3Icon/> </Button>
                                <AlertDialog>
                                  <AlertDialogTrigger render={<Button variant="secondary" size="sm" />}>
                                    <Trash/>
                                  </AlertDialogTrigger>
                                  <AlertDialogContent>
                                    <AlertDialogHeader>
                                      <AlertDialogTitle>Delete this category?</AlertDialogTitle>
                                      <AlertDialogDescription>
                                        This action cannot cancel.
                                      </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                                      <AlertDialogAction onClick={() => deleteMutation.mutate(c.id)}>
                                        Delete
                                      </AlertDialogAction>
                                    </AlertDialogFooter>
                                  </AlertDialogContent>
                                </AlertDialog>
                                </FieldSet>
                            }
                        </TableCell>

                      </TableRow>
                    ))}
                  </TableBody>
            </Table>
        </div>
    )

}