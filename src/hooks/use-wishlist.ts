// coding-standard: maintained
"use client";

import { useMutation } from "@tanstack/react-query";
import { toggleWishlist } from "@/lib/actions/wishlist";
import { callAction } from "@/lib/callAction";

export const useToggleWishlist = () => useMutation({ mutationFn: callAction(toggleWishlist) });
