import type { PageServerLoad } from './$types';
import { missingImage } from "$lib/server/constants";
import { pool } from "$lib/server/db";

export const load: PageServerLoad = async ({ url }) => {
    try {
        const figsResult = await pool.query("SELECT * FROM nonswfigs");
        const figs = figsResult.rows;

        if (figs[0].image === null || figs[0].image === undefined) {
            figs[0].image = missingImage;
        }

        return {
            figs
        }
    }
    catch (error) {
        console.error("Error fetching figures:", error);
        return {
            figs: [],
            error: "Failed to fetch figures :("
        };
    }
}