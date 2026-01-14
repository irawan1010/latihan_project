import Location from "../Components/Elements/Location/Location";
import ProductImage from "../components/Elements/ProductImage/ProductImage";
import ProductPrice from "../components/Elements/ProductPrice/ProductPrice";
import ProductRating from "../components/Elements/ProductRating/ProductRating";
import ProducTitleMerk from "../Components/Elements/ProductTitle/ProducTitleMerk";
import ProductTitle from "../components/Elements/ProductTitle/ProductTitle";

function Layouts() {
  return (
    <div className="flex justify-center items-center min-h-screen ">
      <div className="w-80 bg-slate-50 rounded-2xl shadow-lg overflow-hidden">
        <div>
          <ProductImage />
        </div>
        <div className="p-5">
          <div>
            <ProductTitle />
          </div>
          <div>
            <ProducTitleMerk />
          </div>

          <div>
            <ProductPrice />
          </div>
          <div>
            <ProductRating />
          </div>
          <div>
            <Location />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Layouts;
