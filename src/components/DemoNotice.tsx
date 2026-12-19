import Image from "next/image";

export function DemoNotice() {
  return (
    <div className="demo-notice" role="note" aria-label="Thông báo trang web mẫu">
      <div className="demo-notice-inner">
        <Image
          src="/images/NK.svg"
          alt="NK làm web"
          width={42}
          height={20}
          className="demo-notice-logo"
          priority
        />
        <span>
          Đây là trang web mẫu — nội dung không có thực và là sản phẩm của{" "}
          <strong>
            <a href="https://nklamweb.com" target="_blank" rel="noopener noreferrer">
              NK làm web
            </a>
          </strong>
          .
        </span>
      </div>
    </div>
  );
}
