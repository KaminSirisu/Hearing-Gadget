import { supabase } from "../libs/supabase";
import { toast } from "react-toastify";

export async function getProductImage(productId) {
    const { data, error } = await supabase
        .from("product_images")
        .select("*")
        .eq("product_id", productId)
        .single();

    if (error) throw error;

    return data;
}

export async function createProductImage(data) {
    const { data: image, error } = await supabase
        .from("product_images")
        .insert(data)
        .select()
        .single();

    if (error) {
        toast.error(error.message);
        throw error;
    }
    return image;
}

export async function updateProductImage(productId, imagePath) {
    const { data, error } = await supabase
        .from("product_images")
        .update({
            image_path: imagePath
        })
        .eq("product_id", productId)
        .select()
        .single();
    
    if (error) {
        toast.error(error.message);
        throw error;
    }

    return data;
}

// Deletes the chosen image rows and returns their storage paths.
// .select() returns what was really deleted, so a blocked delete (RLS) shows up as fewer rows.
export async function deleteProductImagesByIds(ids) {
    const { data, error } = await supabase
        .from("product_images")
        .delete()
        .in("id", ids)
        .select("image_path");

    if (error) throw error;

    if (data.length !== ids.length) {
        throw new Error(`Deleted ${data.length} of ${ids.length} images. Check the product_images DELETE policy.`);
    }

    return data.map((row) => row.image_path);
}

export async function deleteProductImage(productId) {
    const { error } = await supabase
        .from("product_images")
        .delete()
        .eq("product_id", productId);

    if (error) throw error;
}