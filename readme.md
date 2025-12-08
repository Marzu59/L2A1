1.interfaces এবং   type Alias এর মধ্যে পার্থক্য : ১.   type Alias দিয়ে টাইপ ইউনিয়ন বা অপসন  আকারে ব্যবহার করা যায় কিন্তু interfaces দিইয়ে তা করা যায় না . ২।  type Aliasদিয়ে  টাইপ এর পরিধি আলাদাভাবে  বাড়ানো যায় না কিন্তু  interfaces এ এটি extends ব্যবহার করে তা করা যায় ;



2. KeyOf keyword ব্যাবহারঃ মুলত object type এর কি গুলো ইউনিয়ন আকারে প্রকাশ করে। যেমন ঃ

type Rich = {
     car: string;
     bari: string;
}

type all = keyOf Rich;

const vhicle : all = "car";


